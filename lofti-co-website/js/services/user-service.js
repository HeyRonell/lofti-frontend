// Handles logging in and out, and remembers who is logged in.

let userService;

class UserService {
    // the logged-in user (empty if nobody is)
    currentUser = {};

    // runs once, when the service is created
    constructor()
    {
        this.loadUser();
    }

    // the login token in the format the API expects
    getHeader()
    {
        if(this.currentUser.token) {
            return {
                    'Authorization': `Bearer ${this.currentUser.token}`
            };
        }

        return {};
    }

    // remembers the user in the browser, so a refresh keeps them logged in
    saveUser(user)
    {
        this.currentUser = {
            token: user.token,
            userId: user.user.id,
            username: user.user.username,
            role: user.user.authorities[0].name
        }
        localStorage.setItem('user', JSON.stringify(this.currentUser));
    }

    // gets the remembered user back, if there is one
    loadUser()
    {
        const user = localStorage.getItem('user');
        if(user)
        {
            this.currentUser = JSON.parse(user);
            axios.defaults.headers.common = {'Authorization': `Bearer ${this.currentUser.token}`}
        }
    }

    // same as getHeader(), but also says we are sending JSON
    getHeaders()
    {
        const headers = {
            'Content-Type': 'application/json'
        }

        if(this.currentUser.token)
        {
            headers.Authorization = `Bearer ${this.currentUser.token}`;
        }

        return headers;
    }

    // the username, or blank if logged out
    getUserName()
    {
        return this.isLoggedIn() ? this.currentUser.username : '';
    }

    // true if we have a login token
    isLoggedIn()
    {
        return this.currentUser.token !== undefined;
    }

    // the whole user object
    getCurrentUser()
    {
        return this.currentUser;
    }

    // rebuilds the black bar at the top for a logged-in or logged-out user
    setHeaderLogin(callback)
    {
        const user = {
                username: this.getUserName(),
                loggedin: this.isLoggedIn(),
                loggedout: !this.isLoggedIn()
            };

        templateBuilder.build('header', user, 'header-user', () => {
            showSearchText();   // keep the search in the box after logging in
            this.showGreeting();
            if(callback) callback();
        });
    }

    // gets the first name from the profile, for the greeting at the top
    loadFirstName()
    {
        if(!this.isLoggedIn()) return;

        const token = this.currentUser.token;

        axios.get(`${config.baseUrl}/profile`)
            .then(response => response.data.firstName)
            .catch(() => "")    // no profile is fine, the username shows instead
            .then(firstName => {
                // skip this if they logged out while it was loading
                if(this.currentUser.token === token) this.setFirstName(firstName);
            });
    }

    // remembers the first name and shows it
    setFirstName(firstName)
    {
        this.currentUser.firstName = (firstName ?? "").trim();
        localStorage.setItem('user', JSON.stringify(this.currentUser));
        this.showGreeting();
    }

    // shows "Hi, George", or the username if the profile has no first name
    showGreeting()
    {
        const greeting = document.getElementById('greeting');
        const firstName = this.currentUser.firstName;

        // undefined means the name is still loading, so wait for it
        if(!greeting || firstName === undefined) return;

        greeting.innerText = `Hi, ${firstName || this.getUserName()}`;
    }

    // POST /register (the site has no sign-up form yet)
    register (username, password, confirm)
    {
        const url = `${config.baseUrl}/register`;
        const register = {
            username: username,
            password: password,
            confirmPassword: confirm,
            role: 'USER'
        };

        axios.post(url, register)
             .then(response => {
                 console.log(response.data)
             })
            .catch(error => {

                const data = {
                    error: "User registration failed."
                };

                templateBuilder.append("error", data, "errors")
            });
    }

    // POST /login, then loads the cart
    login (username, password)
    {
        const url = `${config.baseUrl}/login`;
        const login = {
            username: username,
            password: password
        };

        axios.post(url, login)
            .then(response => {
                this.saveUser(response.data)
                axios.defaults.headers.common = {'Authorization': `Bearer ${this.currentUser.token}`}

                // load the cart after the header is on the page, so its count has somewhere to go
                this.setHeaderLogin(() => cartService.loadCart());
                this.loadFirstName();
                productService.enableButtons();
            })
            .catch(error => {
                const data = {
                    error: "That username and password don't match. Try again."
                };

                templateBuilder.append("error", data, "errors")
            })
    }

    // forgets the user and goes back to the shop
    logout()
    {
        localStorage.removeItem('user');
        axios.defaults.headers.common = {};
        this.currentUser = {};

        this.setHeaderLogin();

        // leave the cart or profile page, which are only for logged-in users
        loadHome();
    }

}

// create the service and show the top bar when the page loads
document.addEventListener('DOMContentLoaded', () => {
    userService = new UserService();
    userService.setHeaderLogin(() => cartService.updateCartDisplay());
    userService.loadFirstName();
});

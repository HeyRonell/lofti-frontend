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
            if(callback) callback();
        });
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
});

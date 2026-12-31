// Runs when someone clicks something. Each function hands the work to a service.

// opens the login pop-up
function showLoginForm()
{
    templateBuilder.build('login-form', {}, 'login', () => {
        document.getElementById("username").focus();
    });
}

// closes any pop-up
function hideModalForm()
{
    templateBuilder.clear('login');
}

// opens the sign-up pop-up
function showSignUpForm()
{
    templateBuilder.build('sign-up-form', {}, 'login', () => {
        document.getElementById("new-username").focus();
    });
}

// the Show and Hide buttons; each one only changes the password box it sits in
function togglePassword(button)
{
    const box = button.closest(".password-field").querySelector("input");
    const show = box.type === "password";

    box.type = show ? "text" : "password";
    button.textContent = show ? "Hide" : "Show";
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
}

// shows a message inside the sign-up form
function showSignUpMessage(text, isError)
{
    const message = document.getElementById("sign-up-message");
    message.innerText = text;
    message.classList.toggle("is-error", isError);
}

// compares the two passwords while typing; true if they match
function checkPasswords()
{
    const password = document.getElementById("new-password").value;
    const confirm = document.getElementById("confirm-password").value;
    const match = password === confirm;

    // say nothing until they start typing the second one
    if(confirm === "") showSignUpMessage("", false);
    else showSignUpMessage(match ? "Passwords match." : "Passwords don't match.", !match);

    return match;
}

// reads the sign-up form, creates the account, then logs in
function signUp()
{
    const username = document.getElementById("new-username").value.trim();
    const password = document.getElementById("new-password").value;
    const button = document.getElementById("sign-up-button");

    // stop here if the passwords are different
    if(!checkPasswords())
    {
        document.getElementById("confirm-password").focus();
        return;
    }

    // a username can't be only spaces
    if(username === "")
    {
        showSignUpMessage("Enter a username.", true);
        return;
    }

    // stops a double click from sending the form twice
    button.disabled = true;

    userService.register(username, password)
        .then(() => {
            hideModalForm();
            userService.login(username, password);
            templateBuilder.append("message", { message: "Account created. You're logged in." }, "errors");
        })
        .catch(error => {
            // they may have closed the form while waiting
            if(!document.getElementById("sign-up-form")) return;

            button.disabled = false;

            // the API answers 400 when the username already exists
            const taken = error.response?.status === 400;
            showSignUpMessage(taken ? "That username is taken. Try another one." : "Your account wasn't created. Try again.", true);
        });
}

// reads the login form and tries to log in
function login()
{
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    userService.login(username, password);
    hideModalForm()
}

// opens the large photo
function showImageDetailForm(product, imageUrl)
{
    const imageDetail = {
        name: product,
        imageUrl: imageUrl
    };

    templateBuilder.build('image-detail',imageDetail,'login')
}

// shows the shop page with every product, or just the ones that match a search
// tabName is for the footer links, which open a category right away
function loadHome(searchText, tabName)
{
    // start fresh, so the filters on screen always match the products
    productService.clearFilters();
    productService.searchText = searchText;
    showSearchText();

    templateBuilder.build('home', {}, 'main', () => {
        loadColors();

        // no wide picture for a search, so the results are right at the top
        showHero(searchText ? undefined : "All clothing");
        if(searchText) document.getElementById("results-title").innerText = `Results for "${searchText}"`;
        loadHeroPrices();

        // the categories come first, because sorting products into types needs them
        categoryService.getAllCategories(loadCategories)
            .then(() => {
                const tab = [...document.querySelectorAll('#category-list button')].find(b => b.innerText === tabName);

                if(tab) tab.click();
                else productService.search();
            });
    });

    window.scrollTo({ top: 0, behavior: "instant" });
}

// shows the profile page
function editProfile(fromCart = false)
{
    profileService.loadProfile(fromCart);
}

// opens the page about Ron, the developer
function showAbout()
{
    templateBuilder.build('about', {}, 'main', () => {
        window.scrollTo({ top: 0, behavior: "instant" });
        markAboutMenu();
        showPhotoDots();
    });
}

// the family photos on the About me page: makes a dot for each photo
function showPhotoDots()
{
    document.querySelectorAll(".slider").forEach(slider => {
        const dots = slider.parentElement.querySelector(".slider-dots");
        const count = slider.children.length;

        for (let index = 0; index < count; index++) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.setAttribute("aria-label", `Photo ${index + 1} of ${count}`);
            dot.onclick = () => showPhoto(slider, index);
            dots.append(dot);
        }

        markPhoto(slider);
    });
}

// which photo is showing, counting from 0
function currentPhoto(slider)
{
    return Math.round(slider.scrollLeft / slider.clientWidth);
}

// slides to a photo
function showPhoto(slider, index)
{
    const lessMovement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    slider.scrollTo({ left: index * slider.clientWidth, behavior: lessMovement ? "instant" : "smooth" });
}

// the arrows; after the last photo it goes back to the first
function movePhoto(button, step)
{
    const slider = button.closest(".framed-photo").querySelector(".slider");
    const count = slider.children.length;
    showPhoto(slider, (currentPhoto(slider) + step + count) % count);
}

// fills in the dot of the photo that is showing
function markPhoto(slider)
{
    slider.parentElement.querySelectorAll(".slider-dots button").forEach((dot, index) => {
        dot.setAttribute("aria-pressed", index === currentPhoto(slider));
    });
}

// the About me menu: slides down to the section that was clicked
function goToAbout(id)
{
    document.getElementById(id).scrollIntoView();
}

// the four titles on the About me page: opens the one that was clicked and closes the others
function toggleFact(button)
{
    document.querySelectorAll(".about-facts button").forEach(title => {
        const isOpen = title === button && title.getAttribute("aria-expanded") === "false";
        title.setAttribute("aria-expanded", isOpen);
        document.getElementById(title.getAttribute("aria-controls")).classList.toggle("open", isOpen);
    });
}

// "Show more" and "Show less" on the About me page
function toggleStory(button)
{
    const story = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = story.classList.toggle("open");
    button.setAttribute("aria-expanded", isOpen);
    button.textContent = isOpen ? "Show less" : "Show more";
}

// marks the section being read in the About me menu
function markAboutMenu()
{
    const sections = [...document.querySelectorAll(".about-section")];
    if (sections.length === 0) return;

    // the menu sits just below the header, however tall it is
    const headerHeight = document.querySelector("header").offsetHeight;
    document.documentElement.style.setProperty("--header-height", `${headerHeight}px`);

    // the last section that has reached the middle of the screen
    let current = sections.findLast(section => section.getBoundingClientRect().top < window.innerHeight / 2) ?? sections[0];

    // the bottom of the page is always the last section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections.at(-1);

    document.querySelectorAll("#about-menu button").forEach((button, index) => {
        if (sections[index] === current) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
    });
}

window.addEventListener("scroll", markAboutMenu, { passive: true });
window.addEventListener("resize", markAboutMenu);

// opens the profile page at the order history
function showOrderHistory()
{
    profileService.loadProfile(false, true);
}

// reads the profile form and saves it
function saveProfile()
{
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const address = document.getElementById("address").value;
    const city = document.getElementById("city").value;
    const state = document.getElementById("state").value;
    const zip = document.getElementById("zip").value;

    const profile = {
        firstName,
        lastName,
        phone,
        email,
        address,
        city,
        state,
        zip
    };

    profileService.updateProfile(profile);
}

// shows the cart page
function showCart()
{
    cartService.openCart();
}

// shows one category (control is the tab that was clicked)
function setCategory(control)
{
    const name = control.innerText;
    const showAll = control.value === "0";

    clearSearch();
    markChosen('category-list', control);
    showTypes(showAll ? undefined : name);
    showHero(name);
    document.getElementById("results-title").innerText = name;

    productService.type = undefined;
    productService.addCategoryFilter(control.value);
    productService.search();
}

// shows one type, like Jeans; clicking it again goes back to the whole category
function setType(control, type)
{
    const alreadyChosen = control.getAttribute('aria-pressed') === "true";
    const tab = document.querySelector('#category-list [aria-pressed=true]');

    clearSearch();
    markChosen('type-list', alreadyChosen ? null : control);
    document.getElementById("results-title").innerText = alreadyChosen ? tab.innerText : type.name;

    productService.type = alreadyChosen ? undefined : type;
    productService.search();

    // the wide picture is tall, so bring the clothes into view
    if(!alreadyChosen) scrollToClothes();
}

// filters by color
function setSubcategory(control)
{
    // clicking the chosen color again turns it off
    const alreadyChosen = control.getAttribute('aria-pressed') === "true";

    markChosen('color-list', alreadyChosen ? null : control);
    document.getElementById("color-name").innerText = alreadyChosen ? "Any" : control.value;

    productService.addSubcategoryFilter(alreadyChosen ? "" : control.value);
    showFilterCount();
    productService.search();
}

// updates the number while the slider is moving
function showPrice(control)
{
    document.getElementById(`${control.id}-display`).innerText = control.value;
}

// filters by lowest price
function setMinPrice(control)
{
    showPrice(control);
    productService.addMinPriceFilter(control.value);
    showFilterCount();
    productService.search();
}

// filters by highest price
function setMaxPrice(control)
{
    showPrice(control);

    // all the way to the right means "no maximum"
    const value = control.value !== control.max ? control.value : "";
    productService.addMaxPriceFilter(value);
    showFilterCount();
    productService.search();
}

// plays an animation from animations.css, starting over if it's already playing
function playAnimation(element, className)
{
    if(!element) return;

    element.classList.remove(className);
    void element.offsetWidth;       // makes the browser notice it was removed
    element.classList.add(className);
}

// pressing Escape closes any pop-up
document.addEventListener('keydown', event => {
    if(event.key === "Escape") hideModalForm();
});

// when the page finishes loading, show the shop
document.addEventListener('DOMContentLoaded', () => {

    loadHome();
});

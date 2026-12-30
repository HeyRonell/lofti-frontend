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
function loadHome(searchText)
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
            .then(() => productService.search());
    });

    window.scrollTo(0, 0);
}

// shows the profile page
function editProfile()
{
    profileService.loadProfile();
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

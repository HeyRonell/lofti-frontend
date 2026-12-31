// Builds the category and color buttons on the shop page.

// the colors in the store, and what each one looks like on screen
const colors = {
    Black: "#111111",
    Charcoal: "#45484f",
    Gray: "#a3a6ad",
    White: "#ffffff",
    Beige: "#e6d8bd",
    Khaki: "#c3b083",
    Tan: "#cf9f6b",
    Brown: "#75482b",
    Olive: "#6d7040",
    Green: "#2c7a4b",
    Blue: "#3f74b5",
    Navy: "#1f2d57",
    Purple: "#5a36b8",
    Pink: "#f2a0b5",
    Red: "#d3222f",
    Rust: "#b8593a",
    Yellow: "#f6ce2e"
};

// The photo buttons. A product belongs to the first type with a word that is in its name.
// To add your own, copy a line and change it. The category must match a name in the database.
const productTypes = [
    { name: "Outerwear", category: "Tops", photo: "denim-jacket.jpg", words: ["jacket", "coat", "parka", "vest", "blazer", "bomber"] },
    { name: "Hoodies & sweaters", category: "Tops", photo: "champion-hoodie.jpg", words: ["hoodie", "sweater", "sweatshirt", "cardigan", "fleece"] },
    { name: "T-shirts & tanks", category: "Tops", photo: "white-tshirt.jpg", words: ["t-shirt", "tee", "tank", "crop top"] },
    { name: "Shirts & blouses", category: "Tops", photo: "blouse.jpg", words: ["shirt", "blouse", "polo"] },
    { name: "Dresses & rompers", category: "Tops", photo: "floral-dress.jpg", words: ["dress", "romper"] },
    { name: "Jeans", category: "Bottoms", photo: "high-waist-jeans.jpg", words: ["jean"] },
    { name: "Shorts", category: "Bottoms", photo: "shorts-button.jpg", words: ["short"] },
    { name: "Skirts", category: "Bottoms", photo: "maxi-skirt.jpg", words: ["skirt"] },
    { name: "Pants", category: "Bottoms", photo: "track-pants.jpg", words: ["pant", "sweatpant", "trouser", "chino", "legging", "jogger"] },
    { name: "Boots", category: "Shoes", photo: "hiking-boots.jpg", words: ["boot"] },
    { name: "Sandals", category: "Shoes", photo: "flip-flops.jpg", words: ["sandal", "flip flop", "slide"] },
    { name: "Dress shoes & flats", category: "Shoes", photo: "dress-shoes-cutout.jpg", words: ["dress shoe", "loafer", "flat", "heel"] },
    { name: "Sneakers", category: "Shoes", photo: "skate-shoes.jpg", words: ["sneaker", "running", "basketball", "skateboard", "slip-on", "reebok"] }
];

// The wide pictures for each tab. The name on the left must match the tab.
// The first picture shows first, and the arrows go through the rest.
// product: shows that product's price, straight from the database
// type: the photo button to open when someone clicks the hero button
// lightText: true for white words, for dark or bright pictures
const heroes = {
    "All clothing": [
        {
            photo: "hero-all.jpg",
            alt: "Five friends in sweatshirts, t-shirts and jeans",
            title: "Everyday clothes, made to mix",
            line: "Hoodies, denim and sneakers you can wear on repeat.",
            button: "Shop all clothing"
        },
        {
            photo: "hero-friends.jpg",
            alt: "Three friends in white tops, denim and baseball caps around an armchair",
            title: "Better with friends",
            line: "White tees and denim that go with everything.",
            type: "T-shirts & tanks",
            button: "Shop t-shirts and tanks",
            atEdge: true
        },
        {
            photo: "hero-soft-layers.jpg",
            alt: "Two friends in button-front tops and ripped jeans",
            title: "Soft tops, worn-in jeans",
            line: "Easy denim for every kind of day.",
            type: "Jeans",
            button: "Shop jeans"
        },
        {
            photo: "hero-street-style.jpg",
            alt: "Four friends in bright layers with skateboards and a bike",
            title: "Layer it your way",
            line: "Jackets and coats with their own personality.",
            type: "Outerwear",
            button: "Shop outerwear"
        }
    ],
    Tops: [
        {
            photo: "hero-tops.jpg",
            alt: "Woman in sunglasses and a white puffer jacket",
            title: "Puffer Jacket",
            line: "Warm quilted jacket with a high collar.",
            product: "Puffer Jacket",
            type: "Outerwear",
            button: "Shop outerwear"
        },
        {
            photo: "hero-white-tshirt.jpg",
            alt: "Man in a boxy white t-shirt and gray shorts",
            title: "Plain White T-Shirt",
            line: "Basic cotton t-shirt with a boxy fit.",
            product: "Plain White T-Shirt",
            type: "T-shirts & tanks",
            button: "Shop t-shirts and tanks",
            lightText: true
        },
        {
            photo: "hero-black-hoodie.jpg",
            alt: "Man pulling up the hood of a black hoodie",
            title: "Black Logo Hoodie",
            line: "Black pullover with a script chest logo.",
            product: "Black Logo Hoodie",
            type: "Hoodies & sweaters",
            button: "Shop hoodies and sweaters"
        },
        {
            photo: "hero-shirts.jpg",
            alt: "Woman in a white off-shoulder blouse",
            title: "Off-Shoulder Blouse",
            line: "Ruffled blouse with full sleeves.",
            product: "Off-Shoulder Blouse",
            type: "Shirts & blouses",
            button: "Shop shirts and blouses",
            lightText: true
        },
        {
            photo: "hero-dresses.jpg",
            alt: "Woman in a long black satin dress",
            title: "Satin Slip Dress",
            line: "Long satin dress with a side slit.",
            product: "Satin Slip Dress",
            type: "Dresses & rompers",
            button: "Shop dresses and rompers"
        }
    ],
    Bottoms: [
        {
            photo: "hero-bottoms.jpg",
            alt: "Man in light blue wide-leg jeans sitting on an orange box",
            title: "Wide-Leg Jeans",
            line: "Light wash denim with a wide leg.",
            product: "Wide-Leg Jeans",
            type: "Jeans",
            button: "Shop jeans"
        },
        {
            photo: "hero-cargo-pants.jpg",
            alt: "Person in sunglasses, a printed shirt and dark cargo pants",
            title: "Slouchy Cargo Pants",
            line: "Relaxed cargos with big side pockets.",
            product: "Slouchy Cargo Pants",
            type: "Pants",
            button: "Shop pants"
        },
        {
            photo: "hero-shorts.jpg",
            alt: "Man and woman in matching pink shorts",
            title: "Athletic Shorts",
            line: "Lightweight shorts for working out.",
            product: "Athletic Shorts",
            type: "Shorts",
            button: "Shop shorts"
        },
        {
            photo: "hero-mini-skirt.jpg",
            alt: "Woman in a white shirt and a black mini skirt",
            title: "Side-Slit Mini Skirt",
            line: "Fitted mini skirt with a small side slit.",
            product: "Side-Slit Mini Skirt",
            type: "Skirts",
            button: "Shop skirts"
        }
    ],
    Shoes: [
        {
            photo: "hero-shoes.jpg",
            alt: "Red running shoe on a red background",
            title: "Running Shoes",
            line: "Lightweight knit, ready for every mile.",
            product: "Running Shoes",
            type: "Sneakers",
            button: "Shop sneakers",
            lightText: true
        },
        {
            photo: "hero-boots.jpg",
            alt: "Woman in black combat boots and a white blazer",
            title: "Combat Boots",
            line: "Military-style lace-up boots.",
            product: "Combat Boots",
            type: "Boots",
            button: "Shop boots"
        },
        {
            photo: "hero-sandals.jpg",
            alt: "Man kicking one foot up in black sandals",
            title: "Sport Sandals",
            line: "Comfortable strappy sandals for summer.",
            product: "Sport Sandals",
            type: "Sandals",
            button: "Shop sandals"
        },
        {
            photo: "hero-dress-shoes.jpg",
            alt: "Black pointed heels",
            title: "Pointed Heels",
            line: "Classic patent dress heels.",
            product: "Pointed Heels",
            type: "Dress shoes & flats",
            button: "Shop dress shoes and flats"
        }
    ]
};

// which picture is showing (0 is the first one)
let heroIndex = 0;

// product prices by name, filled in by loadHeroPrices()
const heroPrices = {};

// category names by ID, like { 1: "Tops" }, filled in by loadCategories()
const categoryNames = {};

// finds the type for one product, or undefined if none of the words fit
function getType(product)
{
    return productTypes.find(type => {
        // matches whole words, so "tee" doesn't match "steel"; the end allows plurals
        const words = new RegExp(`\\b(${type.words.join("|")})(e?s)?\\b`, "i");

        return type.category === categoryNames[product.categoryId] && words.test(product.name);
    });
}

// shows one wide picture for a tab, or hides it if that tab doesn't have any
function showHero(tabName, index = 0)
{
    const section = document.getElementById('hero');
    const slides = heroes[tabName];

    section.classList.toggle('hidden', !slides);
    if(!slides) return;

    // going past either end wraps around to the other end
    heroIndex = (index + slides.length) % slides.length;
    const hero = slides[heroIndex];
    showHeroControls(slides);

    section.dataset.tab = tabName;
    section.classList.toggle('light-text', hero.lightText === true);
    section.classList.toggle('at-edge', hero.atEdge === true);   // the people are at the right edge

    const photo = document.getElementById('hero-photo');
    if(photo.getAttribute('src') !== `images/${hero.photo}`)
    {
        fadeOldHero(photo);
        photo.src = `images/${hero.photo}`;
    }
    photo.alt = hero.alt;
    photo.onclick = () => openHero(hero);

    document.getElementById('hero-title').innerText = hero.title;
    document.getElementById('hero-line').innerText = hero.line;

    const price = heroPrices[hero.product];
    document.getElementById('hero-price').innerText = price ? `$${price.toFixed(2)}` : "";

    const button = document.getElementById('hero-button');
    button.innerText = hero.button;
    button.onclick = () => openHero(hero);

    startHeroTimer();
}

// how long each picture stays up, in milliseconds (6000 is 6 seconds)
const heroDelay = 6000;
let heroTimer;

// true after someone clicks pause, or if their computer is set to show less motion
let heroPaused = matchMedia('(prefers-reduced-motion: reduce)').matches;

// waits, then shows the next picture; every change starts the wait over
function startHeroTimer()
{
    clearTimeout(heroTimer);
    showHeroPause();

    if(!heroPaused) heroTimer = setTimeout(autoMoveHero, heroDelay);
}

function autoMoveHero()
{
    const section = document.getElementById('hero');

    // stop if they left the shop page, or if this tab only has one picture
    if(!section || section.classList.contains('hidden') || heroes[section.dataset.tab].length < 2) return;

    // wait longer if they are using the banner, or can't see it right now
    const inUse = section.matches(':hover') || section.querySelector(':focus-visible');
    const outOfView = document.hidden || section.getBoundingClientRect().bottom < 100 || document.querySelector('.modal');

    if(inUse || outOfView) startHeroTimer();
    else moveHero(1);
}

// the pause and play button
function toggleHeroPause()
{
    heroPaused = !heroPaused;
    startHeroTimer();
}

function showHeroPause()
{
    const button = document.getElementById('hero-pause');
    button.classList.toggle('is-paused', heroPaused);
    button.setAttribute('aria-label', heroPaused ? "Play the pictures" : "Pause the pictures");

    // screen readers only read out the changes someone makes, not the automatic ones
    document.querySelector('.hero-text').setAttribute('aria-live', heroPaused ? "polite" : "off");
}

// moves to the next picture (1) or the one before (-1)
function moveHero(step)
{
    showHero(document.getElementById('hero').dataset.tab, heroIndex + step);
}

// makes one dot for each picture, and hides the controls if there is only one
function showHeroControls(slides)
{
    document.getElementById('hero-controls').classList.toggle('hidden', slides.length < 2);

    const dots = document.getElementById('hero-dots');

    // only rebuild the dots for a new tab, so the keyboard keeps its place
    if(dots.children.length !== slides.length || dots.firstElementChild.title !== slides[0].title)
    {
        dots.innerHTML = "";

        slides.forEach((slide, index) => {
            const dot = document.createElement('button');
            dot.type = "button";
            dot.title = slide.title;
            dot.setAttribute('aria-label', `Show ${slide.title}`);
            dot.addEventListener('click', () => moveHero(index - heroIndex));
            dots.appendChild(dot);

            // load the pictures early, so they are ready when someone clicks
            new Image().src = `images/${slide.photo}`;
        });
    }

    markChosen('hero-dots', dots.children[heroIndex]);
}

// on phones, swiping sideways changes the picture
let swipeStart = null;

function startSwipe(event)
{
    swipeStart = event.touches[0];
}

function endSwipe(event)
{
    if(!swipeStart) return;

    const x = event.changedTouches[0].clientX - swipeStart.clientX;
    const y = event.changedTouches[0].clientY - swipeStart.clientY;
    swipeStart = null;

    // ignore small movements, and scrolling up or down
    if(Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 2 && !document.getElementById('hero-controls').classList.contains('hidden'))
    {
        moveHero(x < 0 ? 1 : -1);
    }
}

// leaves a copy of the old picture on top, then fades it away to show the new one
function fadeOldHero(photo)
{
    // clicking quickly could leave an older copy behind
    document.querySelector('.hero-old')?.remove();

    const old = document.createElement('img');
    old.src = photo.src;
    old.alt = "";
    old.className = "hero-old";
    old.style.height = `${photo.offsetHeight}px`;
    old.style.objectPosition = getComputedStyle(photo).objectPosition;
    old.addEventListener('animationend', () => old.remove());
    photo.after(old);

    // wait for the new picture to load, so there is never a blank space
    const start = () => old.classList.add('fade-out');
    photo.addEventListener('load', start, { once: true });
    photo.addEventListener('error', start, { once: true });

    playAnimation(document.querySelector('.hero-text'), 'rise');
}

// gets the prices from the API, then shows the one for the tab that is open
function loadHeroPrices()
{
    axios.get(`${config.baseUrl}/products`)
        .then(response => {
            response.data.forEach(product => heroPrices[product.name] = product.price);

            // skip this if someone already left the shop page
            const section = document.getElementById('hero');
            if(section && !productService.searchText) showHero(section.dataset.tab, heroIndex);
        })
        .catch(() => {});   // no prices is fine, the picture still shows
}

// runs when someone clicks the button on the wide picture
function openHero(hero)
{
    const button = [...document.querySelectorAll('#type-list button')]
        .find(b => b.innerText === hero.type);

    // open the type, unless it's already open
    if(button && button.getAttribute('aria-pressed') !== "true") button.click();

    scrollToClothes();
}

// moves down to the photo buttons and the clothes
function scrollToClothes()
{
    document.getElementById('type-list').scrollIntoView();
}

// how many products are in each featured row
const featuredCount = 5;

// the wide picture above each featured row, with the category's name on it
const dividers = {
    Tops: { photo: "divider-tops.jpg", alt: "Two people in black graphic t-shirts at night" },
    Bottoms: { photo: "divider-bottoms.jpg", alt: "Three people on a bench in blue, black and white pants" },
    Shoes: { photo: "divider-shoes.jpg", alt: "Beige sneaker on a wet street at night" }
};

// the All clothing page: one row of featured products for each category
function showFeatured(products)
{
    const content = document.getElementById('content');
    content.innerHTML = "";

    Object.entries(categoryNames).forEach(([id, name]) => {
        const picks = pickFeatured(products.filter(product => product.categoryId === Number(id)));

        // skip a category that has no products
        if(picks.length === 0) return;

        const section = document.createElement('section');
        section.className = "featured";
        content.appendChild(section);

        const header = document.createElement('div');
        section.appendChild(header);

        // clicking the picture opens the category too
        const divider = dividers[name];
        if(divider)
        {
            header.className = "divider";
            header.addEventListener('click', () => openCategory(id));

            const picture = document.createElement('img');
            picture.src = `images/${divider.photo}`;
            picture.alt = divider.alt;
            header.appendChild(picture);
        }

        const title = document.createElement('h2');
        title.className = "featured-title";
        title.innerText = name;
        header.appendChild(title);

        const row = document.createElement('div');
        row.className = "featured-row";
        row.id = `featured-${id}`;
        section.appendChild(row);
        templateBuilder.build('product', { products: picks }, row.id, productService.enableButtons);

        const more = document.createElement('button');
        more.type = "button";
        more.className = "btn btn-outline show-more";
        more.innerText = `Show more ${name.toLowerCase()}`;
        more.addEventListener('click', () => openCategory(id));
        section.appendChild(more);
    });
}

// picks products marked as featured in the database, one of each type first so the row has variety
function pickFeatured(products)
{
    // photos that fill the whole card (named full-...) go first
    const fillsCard = product => product.imageUrl.startsWith("full-") ? 1 : 0;

    const featured = products.filter(product => product.featured)
        .sort((a, b) => fillsCard(b) - fillsCard(a));
    const others = products.filter(product => !product.featured);

    const firstOfType = featured.filter((product, index) =>
        featured.findIndex(other => getType(other) === getType(product)) === index);

    // a Set removes repeats; if there aren't enough featured products, the others fill the row
    return [...new Set([...firstOfType, ...featured, ...others])].slice(0, featuredCount);
}

// opens a category's full page, the same as clicking its tab
function openCategory(id)
{
    document.querySelector(`#category-list button[value="${id}"]`)?.click();
    // jump straight to the top instead of gliding there
    window.scrollTo({ top: 0, behavior: "instant" });
}

// makes one tab for each category from the API, then the photo buttons
function loadCategories(categories)
{
    const list = document.getElementById('category-list');

    categories.forEach(c => {
        categoryNames[c.categoryId] = c.name;

        const button = document.createElement('button');
        button.type = "button";
        button.value = c.categoryId;
        button.innerText = c.name;
        button.setAttribute('aria-pressed', "false");
        button.addEventListener('click', () => setCategory(button));
        list.appendChild(button);
    })

    showTypes();
}

// shows the photo buttons for one category, or all of them
function showTypes(categoryName)
{
    const list = document.getElementById('type-list');
    list.innerHTML = "";

    productTypes
        .filter(type => !categoryName || type.category === categoryName)
        .forEach(type => {
            const button = document.createElement('button');
            button.type = "button";
            button.setAttribute('aria-pressed', "false");
            button.addEventListener('click', () => setType(button, type));

            const frame = document.createElement('div');
            frame.className = "type-photo";
            button.appendChild(frame);

            const photo = document.createElement('img');
            photo.src = `images/products/${type.photo}`;
            photo.alt = "";
            frame.appendChild(photo);

            const label = document.createElement('span');
            label.innerText = type.name;
            button.appendChild(label);

            list.appendChild(button);
        });
}

// makes one round button for each color above
function loadColors()
{
    const list = document.getElementById('color-list');

    Object.entries(colors).forEach(([name, value]) => {
        const button = document.createElement('button');
        button.type = "button";
        button.value = name;
        button.title = name;
        button.style.backgroundColor = value;
        button.setAttribute('aria-label', name);
        button.setAttribute('aria-pressed', "false");
        button.addEventListener('click', () => setSubcategory(button));
        list.appendChild(button);
    })
}

// marks one button in a list as chosen, or none of them
function markChosen(listId, chosen)
{
    document.querySelectorAll(`#${listId} button`).forEach(button => {
        button.setAttribute('aria-pressed', button === chosen);
    });
}

// opens or closes the color and price filters
function toggleFilters()
{
    const panel = document.getElementById("filter-panel");
    const closed = panel.classList.toggle("hidden");
    document.getElementById("filter-button").setAttribute("aria-expanded", !closed);
}

// shows how many color and price filters are on, like "Filter (2)"
function showFilterCount()
{
    const { minPrice, maxPrice, subCategory } = productService.filter;
    const count = [minPrice, maxPrice, subCategory].filter(value => value !== undefined).length;

    document.getElementById("filter-label").innerText = count > 0 ? `Filter (${count})` : "Filter";
}

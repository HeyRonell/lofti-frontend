// The search box at the top: suggestions while typing, then a page of results.

// how many suggestions to show at once
const maxSuggestions = 6;

// every product, loaded when someone clicks into the search box
let searchProducts = [];

// makes words easy to compare: "T-Shirt" becomes "t shirt tshirt", so both spellings work
function simplify(text)
{
    const lower = (text ?? "").toLowerCase();
    return `${lower.replaceAll("-", " ")} ${lower.replaceAll("-", "")}`;
}

// splits a search into words, without plurals: "Red Dresses" becomes ["red", "dress"]
function getSearchWords(text)
{
    return text.toLowerCase()
        .replaceAll("-", "")
        .split(/[^a-z0-9]+/)
        .filter(word => word !== "")
        .map(word => word === "grey" ? "gray" : word)
        .map(word => word.replace(/(ss|sh|ch|x)es$/, "$1"))
        .map(word => word.length > 3 && !word.endsWith("ss") ? word.replace(/s$/, "") : word);
}

// true if the text has the word. Short words must start a word, so "red" doesn't match "layered"
function hasWord(text, word)
{
    return ` ${text}`.includes(` ${word}`) || (word.length > 3 && text.includes(word));
}

// picks the products that match every word, best matches first
function findMatches(products, text)
{
    const words = getSearchWords(text);
    if(words.length === 0) return [];

    // look at the name, color and category first
    let matches = products.filter(product => {
        const details = simplify(`${product.name} ${product.subCategory ?? ""} ${categoryNames[product.categoryId] ?? ""}`);
        return words.every(word => hasWord(details, word));
    });

    // nothing? then try the type (like Outerwear) and the description too
    if(matches.length === 0)
    {
        matches = products.filter(product => {
            const details = simplify(`${product.name} ${product.subCategory ?? ""} ${getType(product)?.name ?? ""} ${product.description ?? ""}`);
            return words.every(word => hasWord(details, word));
        });
    }

    return matches.sort((a, b) => getScore(b, words) - getScore(a, words));
}

// a higher score means a closer match
function getScore(product, words)
{
    const name = ` ${simplify(product.name)}`;
    const type = ` ${simplify(getType(product)?.name)}`;

    // 2 points for each word in the name, 1 for each word in the type
    return words.reduce((score, word) =>
        score + (name.includes(` ${word}`) ? 2 : 0) + (type.includes(` ${word}`) ? 1 : 0), 0);
}

// gets the products from the API, so new ones can be found too
function loadSearchProducts()
{
    axios.get(`${config.baseUrl}/products`)
        .then(response => {
            searchProducts = response.data;
            showSuggestions();
        })
        .catch(() => {});   // no suggestions, but pressing Enter still searches
}

// shows the best matches under the search box
function showSuggestions()
{
    const input = document.getElementById('search-input');
    const list = document.getElementById('suggestions');

    // only while someone is typing in the box
    if(!input || document.activeElement !== input) return;

    list.innerHTML = "";

    const text = input.value.trim();
    const matches = findMatches(searchProducts, text);

    matches.slice(0, maxSuggestions).forEach(product => list.appendChild(makeSuggestion(product)));

    if(matches.length > maxSuggestions)
    {
        const all = document.createElement('button');
        all.type = "button";
        all.className = "see-all";
        all.innerText = `See all ${matches.length} results`;
        all.addEventListener('click', () => runSearch(text));
        list.appendChild(all);
    }

    list.classList.toggle('hidden', matches.length === 0);
}

// makes one suggestion: a small photo, the name and the price
function makeSuggestion(product)
{
    const button = document.createElement('button');
    button.type = "button";
    button.className = "suggestion";
    button.addEventListener('click', () => runSearch(product.name));

    const frame = document.createElement('span');
    frame.className = "photo";
    button.appendChild(frame);

    const photo = document.createElement('img');
    photo.src = `images/products/${productService.getPhoto(product.imageUrl)}`;
    photo.alt = "";
    frame.appendChild(photo);

    const name = document.createElement('span');
    name.innerText = product.name;
    button.appendChild(name);

    const price = document.createElement('strong');
    price.innerText = `$${product.price.toFixed(2)}`;
    button.appendChild(price);

    return button;
}

function hideSuggestions()
{
    document.getElementById('suggestions')?.classList.add('hidden');
}

// shows the results page for some text
function runSearch(text)
{
    text = text.trim();
    if(text === "") return;

    hideSuggestions();
    document.activeElement.blur();      // closes the keyboard on phones
    loadHome(text);
}

// puts the current search in the box, or empties it
function showSearchText()
{
    const input = document.getElementById('search-input');
    if(input) input.value = productService.searchText ?? "";
}

// stops searching, for when someone picks a tab or a type instead
function clearSearch()
{
    if(!productService.searchText) return;

    productService.searchText = undefined;
    showSearchText();
}

// the arrow keys move through the suggestions, and Escape closes them
document.addEventListener('keydown', event => {
    const search = event.target.closest?.('.search');
    if(!search) return;

    if(event.key === "Escape") hideSuggestions();

    if(event.key === "ArrowDown" || event.key === "ArrowUp")
    {
        event.preventDefault();

        const items = [search.querySelector('input'), ...search.querySelectorAll('#suggestions:not(.hidden) button')];
        const next = items.indexOf(event.target) + (event.key === "ArrowDown" ? 1 : -1);
        items[next]?.focus();
    }
});

// clicking anywhere else closes the suggestions
document.addEventListener('click', event => {
    if(!event.target.closest('.search')) hideSuggestions();
});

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
    Pink: "#f2a0b5",
    Red: "#d3222f",
    Yellow: "#f6ce2e"
};

// makes one button for each category from the API
function loadCategories(categories)
{
    const list = document.getElementById('category-list');

    categories.forEach(c => {
        const button = document.createElement('button');
        button.type = "button";
        button.value = c.categoryId;
        button.innerText = c.name;
        button.setAttribute('aria-pressed', "false");
        button.addEventListener('click', () => setCategory(button));
        list.appendChild(button);
    })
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

// The sizes on the product cards.

const letterSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const waistSizes = ["28", "29", "30", "31", "32", "33", "34", "36", "38", "40", "42", "44"];
const shoeSizes = ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"];

// Which sizes each category comes in. The name on the left must match a category in the database.
// A category that isn't here doesn't show any sizes.
const categorySizes = {
    Tops: letterSizes,
    Bottoms: letterSizes,
    Shoes: shoeSizes
};

// Types that are different from the rest of their category. The name must match a type in filter.js.
const typeSizes = {
    Jeans: waistSizes,
    Pants: waistSizes
};

// the sizes for one product, in the form the template needs
function getSizes(product)
{
    const sizes = typeSizes[getType(product)?.name] ?? categorySizes[categoryNames[product.categoryId]] ?? [];
    return sizes.map(size => ({ size: size }));
}

// more than six sizes don't fit in one row, so those go in a list that opens and closes
function hasSizeList(product)
{
    return getSizes(product).length > 6;
}

// runs when a size is clicked; the red line goes under the one that was picked
function pickSize(button)
{
    const card = button.closest(".product");
    const picker = card.querySelector(".size-picker");

    card.querySelectorAll(".sizes button").forEach(size => {
        size.setAttribute("aria-pressed", size === button);
    });

    card.querySelector(".sizes").classList.remove("is-missing");
    card.querySelector(".add-button button").innerText = "Add to cart";

    // a list closes again, and its title shows the size
    if(picker.classList.contains("size-list"))
    {
        const toggle = picker.querySelector(".size-toggle");
        toggle.firstElementChild.innerText = `Size ${button.textContent}`;
        toggle.classList.add("is-picked");
        toggle.focus();
        openSizes(picker, false);
    }
}

// runs when the title of a size list is clicked; only one list is open at a time
function toggleSizes(toggle)
{
    const picker = toggle.closest(".size-picker");
    const isOpen = picker.classList.contains("is-open");

    document.querySelectorAll(".size-picker.is-open").forEach(other => openSizes(other, false));
    openSizes(picker, !isOpen);
}

// opens or closes one size list; the slide is in animations.css
function openSizes(picker, isOpen)
{
    picker.classList.toggle("is-open", isOpen);
    picker.querySelector(".size-toggle").setAttribute("aria-expanded", isOpen);
}

// the size that was picked on a card, or "" if the product doesn't have sizes
function getPickedSize(card)
{
    return card.querySelector(".sizes [aria-pressed=true]")?.textContent ?? "";
}

// true if the card has sizes but none was picked yet; also points the sizes out in red
function isMissingSize(card)
{
    const picker = card.querySelector(".size-picker");
    const sizes = card.querySelector(".sizes");
    const missing = sizes.querySelector("button") !== null && getPickedSize(card) === "";

    if(missing)
    {
        playAnimation(sizes, "is-missing");

        if(!picker.classList.contains("size-list")) sizes.querySelector("button").focus();
        else if(!picker.classList.contains("is-open")) toggleSizes(picker.querySelector(".size-toggle"));
    }

    return missing;
}

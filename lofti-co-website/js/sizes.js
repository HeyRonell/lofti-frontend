// The sizes on the product cards.

// Which sizes each category comes in. The name on the left must match a category in the database.
// A category that isn't here doesn't show any sizes.
const categorySizes = {
    Tops: ["XS", "S", "M", "L", "XL", "XXL"]
};

// the sizes for one product, in the form the template needs
function getSizes(product)
{
    const sizes = categorySizes[categoryNames[product.categoryId]] ?? [];
    return sizes.map(size => ({ size: size }));
}

// runs when a size is clicked; the red line goes under the one that was picked
function pickSize(button)
{
    const card = button.closest(".product");

    card.querySelectorAll(".sizes button").forEach(size => {
        size.setAttribute("aria-pressed", size === button);
    });

    card.querySelector(".sizes").classList.remove("is-missing");
    card.querySelector(".add-button button").innerText = "Add to cart";
}

// the size that was picked on a card, or "" if the product doesn't have sizes
function getPickedSize(card)
{
    return card.querySelector(".sizes [aria-pressed=true]")?.innerText ?? "";
}

// true if the card has sizes but none was picked yet; also points the sizes out in red
function isMissingSize(card)
{
    const sizes = card.querySelector(".sizes");
    const missing = sizes.querySelector("button") !== null && getPickedSize(card) === "";

    if(missing)
    {
        playAnimation(sizes, "is-missing");
        sizes.querySelector("button").focus();
    }

    return missing;
}

// Everything for the cart and checkout.

let cartService;

class ShoppingCartService {

    // a copy of the cart from the API
    cart = {
        items:[],
        total:0
    };

    // where the order will be sent, loaded from the user's profile
    profile = {};

    // POST /cart/products/{id}
    addToCart(productId, button)
    {
        const url = `${config.baseUrl}/cart/products/${productId}`;

        axios.post(url, {})
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()
                playAnimation(document.getElementById("cart-items"), "pop");
                this.confirmAdded(button);

            })
            .catch(error => {

                const data = {
                    error: "That item wasn't added to your cart. Try again."
                };

                templateBuilder.append("error", data, "errors")
            })
    }

    // changes the button to "Added" for a moment
    confirmAdded(button)
    {
        if(!button) return;

        button.innerText = "Added";
        button.classList.add("is-added");

        // if it is clicked again, start the timer over
        clearTimeout(button.timer);
        button.timer = setTimeout(() => {
            button.innerText = "Add to cart";
            button.classList.remove("is-added");
        }, 1500);
    }

    // saves the cart that the API sent back
    setCart(data)
    {
        this.cart = {
            items: [],
            total: 0
        }

        this.cart.total = data.total;

        for (const [key, value] of Object.entries(data.items)) {
            this.cart.items.push(value);
        }
    }

    // GET /cart, only to update the number at the top
    loadCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.get(url)
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "Your cart didn't load. Try logging in again."
                };

                templateBuilder.append("error", data, "errors")
            })

    }

    // gets the latest cart and shipping address, then shows the cart page
    openCart()
    {
        return Promise.all([
                axios.get(`${config.baseUrl}/cart`),
                axios.get(`${config.baseUrl}/profile`)
            ])
            .then(([cartResponse, profileResponse]) => {
                this.setCart(cartResponse.data);
                this.profile = profileResponse.data;

                this.updateCartDisplay();
                this.loadCartPage();
                window.scrollTo(0, 0);
            })
            .catch(error => {
                this.showError("Your cart didn't load. Try logging in again.");
            });
    }

    // builds the cart page, or the empty message
    loadCartPage()
    {
        const contentDiv = this.startPage("Your cart");

        if(this.cart.items.length === 0)
        {
            const empty = this.addElement(contentDiv, "div", "empty");
            this.addElement(empty, "h2", "", "Nothing in here yet");
            this.addButton(empty, "btn btn-main", "Shop all clothing", () => loadHome());
            return;
        }

        const list = this.addElement(contentDiv, "div", "cart-items-list");
        this.cart.items.forEach(item => {
            const details = this.buildItem(item, list);
            this.buildQuantity(item, details);
        });

        this.buildTotal(contentDiv, this.cart.total);
        this.buildShipping(contentDiv);
    }

    // clears the page and adds a heading, ready for content
    startPage(title)
    {
        const main = document.getElementById("main")
        main.innerHTML = "";

        const contentDiv = this.addElement(main, "div", "content-form cart-page");
        contentDiv.id = "content";

        this.addElement(contentDiv, "h1", "", title);
        return contentDiv;
    }

    // one product row, used on the cart page and the order page
    buildItem(item, parent)
    {
        const row = this.addElement(parent, "div", "cart-item");

        const photo = this.addElement(row, "button", "photo");
        photo.type = "button";
        const img = this.addElement(photo, "img");
        img.src = `images/products/${productService.getPhoto(item.product.imageUrl)}`;
        img.alt = item.product.name;
        photo.addEventListener("click", () => showImageDetailForm(item.product.name, img.src));

        const details = this.addElement(row, "div");
        this.addElement(details, "h2", "", item.product.name);
        this.addElement(details, "p", "color", item.product.subCategory);
        this.addElement(details, "p", "", `${item.quantity} × $${item.product.price.toFixed(2)}`);

        this.addElement(row, "span", "price", `$${item.lineTotal.toFixed(2)}`);
        return details;
    }

    // the minus, plus and remove buttons
    buildQuantity(item, parent)
    {
        const id = item.product.productId;
        const name = item.product.name;
        const controls = this.addElement(parent, "div", "quantity");

        const minus = this.addButton(controls, "", "−", () => this.updateQuantity(id, item.quantity - 1, minus.id));
        minus.id = `minus-${id}`;
        minus.disabled = item.quantity <= 1;
        minus.setAttribute("aria-label", `One less ${name}`);

        this.addElement(controls, "span", "", item.quantity);

        const plus = this.addButton(controls, "", "+", () => this.updateQuantity(id, item.quantity + 1, plus.id));
        plus.id = `plus-${id}`;
        plus.setAttribute("aria-label", `One more ${name}`);

        const remove = this.addButton(parent, "btn btn-quiet remove", "Remove", () => this.removeFromCart(id));
        remove.setAttribute("aria-label", `Remove ${name}`);
    }

    buildTotal(parent, total)
    {
        const row = this.addElement(parent, "div", "cart-summary");
        this.addElement(row, "span", "", "Total");
        this.addElement(row, "span", "cart-total", `$${total.toFixed(2)}`);
    }

    // the shipping address, and the buttons at the bottom of the cart
    buildShipping(parent)
    {
        const shipping = this.addElement(parent, "div", "shipping");
        const actions = this.addElement(parent, "div", "cart-actions");

        if(this.hasAddress())
        {
            this.addElement(shipping, "h2", "", "Shipping to");
            this.addElement(shipping, "p", "", this.formatAddress(this.profile));
            this.addButton(shipping, "btn btn-quiet", "Change address", () => editProfile(true));

            const placeOrder = this.addButton(actions, "btn btn-main", "Place order", () => this.checkout(placeOrder));
        }
        else
        {
            this.addElement(shipping, "h2", "", "Where should we send it?");
            this.addElement(shipping, "p", "", "Add your full address to your profile, then you can place your order.");

            this.addButton(actions, "btn btn-main", "Add address", () => editProfile(true));
        }

        this.addButton(actions, "btn btn-quiet", "Clear cart", () => this.clearCart());
    }

    // checks that the address is complete
    hasAddress()
    {
        const { address, city, state, zip } = this.profile;

        // true only if none of them are blank
        return [address, city, state, zip].every(part => part && part.trim() !== "");
    }

    // puts the address on one line
    formatAddress(place)
    {
        return `${place.address}, ${place.city}, ${place.state} ${place.zip}`;
    }

    // PUT /cart/products/{id} with the new quantity
    updateQuantity(productId, quantity, buttonId)
    {
        const url = `${config.baseUrl}/cart/products/${productId}`;

        axios.put(url, { quantity: quantity })
            .then(response => {
                this.setCart(response.data);
                this.updateCartDisplay();
                this.loadCartPage();

                // the page was rebuilt, so put the keyboard back on the same button
                document.getElementById(buttonId)?.focus();
            })
            .catch(error => {
                this.showError("The quantity didn't change. Try again.");
            });
    }

    // takes one product out of the cart, whatever its quantity
    removeFromCart(productId)
    {
        const url = `${config.baseUrl}/cart/products/${productId}`;

        axios.delete(url)
            .then(response => {
                // the API sends back the updated cart, so show that
                this.setCart(response.data);
                this.updateCartDisplay();
                this.loadCartPage();
            })
            .catch(error => {
                this.showError("That item wasn't removed. Try again.");
            });
    }

    // POST /orders, then shows the order page
    checkout(button)
    {
        // stops a double click from sending the order twice
        button.disabled = true;

        // the API clears the cart, so keep a copy to show on the next page
        const purchased = this.cart;

        axios.post(`${config.baseUrl}/orders`)
            .then(response => {
                this.setCart({ items: {}, total: 0 });
                this.updateCartDisplay();
                this.loadOrderPage(response.data, purchased);
            })
            .catch(error => {
                button.disabled = false;
                this.showError("Your order wasn't placed. Try again.");
            });
    }

    // makes a random 11-digit number, like 13101976324, just for show
    // the real order ID is saved in the database
    makeOrderNumber()
    {
        return Math.floor(10000000000 + Math.random() * 90000000000);
    }

    // builds the "Order placed" page
    loadOrderPage(order, purchased)
    {
        const contentDiv = this.startPage("Order placed");

        this.addElement(contentDiv, "p", "order-number", `Your order number is #${this.makeOrderNumber()}.`);

        const list = this.addElement(contentDiv, "div", "cart-items-list");
        purchased.items.forEach(item => {
            this.buildItem(item, list);
        });

        this.buildTotal(contentDiv, purchased.total);

        const shipping = this.addElement(contentDiv, "div", "shipping");
        this.addElement(shipping, "h2", "", "Shipping to");
        this.addElement(shipping, "p", "", this.formatAddress(order));

        const actions = this.addElement(contentDiv, "div", "cart-actions");
        this.addButton(actions, "btn btn-main", "Keep shopping", () => loadHome());

        window.scrollTo(0, 0);
    }

    // shows a red message in the corner
    showError(message)
    {
        templateBuilder.append("error", { error: message }, "errors");
    }

    // creates an element, adds it to the page and returns it
    addElement(parent, tag, classes = "", text = "")
    {
        const element = document.createElement(tag);
        element.className = classes;
        element.innerText = text;
        parent.appendChild(element);
        return element;
    }

    // same as addElement, but for a button; onClick runs when it is clicked
    addButton(parent, classes, text, onClick)
    {
        const button = this.addElement(parent, "button", classes, text);
        button.type = "button";
        button.addEventListener("click", onClick);
        return button;
    }

    // DELETE /cart, then shows the empty cart
    clearCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.delete(url)
             .then(response => {
                 this.cart = {
                     items: [],
                     total: 0
                 }

                 this.cart.total = response.data.total;

                 for (const [key, value] of Object.entries(response.data.items)) {
                     this.cart.items.push(value);
                 }

                 this.updateCartDisplay()
                 this.loadCartPage()

             })
             .catch(error => {

                 const data = {
                     error: "Your cart wasn't cleared. Try again."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }

    // updates the cart number in the top bar
    updateCartDisplay()
    {
        try {
            // count every item, so adding a second one of the same product shows
            const itemCount = this.cart.items.reduce((sum, item) => sum + item.quantity, 0);
            const cartControl = document.getElementById("cart-items")

            cartControl.innerText = itemCount;
        }
        catch (e) {

        }
    }
}





// create the service when the page loads, and get the cart if logged in
document.addEventListener('DOMContentLoaded', () => {
    cartService = new ShoppingCartService();

    if(userService.isLoggedIn())
    {
        cartService.loadCart();
    }

});

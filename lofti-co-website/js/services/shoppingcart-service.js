let cartService;

class ShoppingCartService {

    cart = {
        items:[],
        total:0
    };

    addToCart(productId)
    {
        const url = `${config.baseUrl}/cart/products/${productId}`;
        // const headers = userService.getHeaders();

        axios.post(url, {})// ,{headers})
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "That item wasn't added to your cart. Try again."
                };

                templateBuilder.append("error", data, "errors")
            })
    }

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

    loadCartPage()
    {
        const main = document.getElementById("main")
        main.innerHTML = "";

        const contentDiv = this.addElement(main, "div", "content-form cart-page");
        contentDiv.id = "content";

        this.addElement(contentDiv, "h1", "", "Your cart");

        if(this.cart.items.length === 0)
        {
            const empty = this.addElement(contentDiv, "div", "empty");
            this.addElement(empty, "h2", "", "Nothing in here yet");
            this.addButton(empty, "btn btn-main", "Shop all clothing", () => loadHome());
            return;
        }

        const list = this.addElement(contentDiv, "div", "cart-items-list");
        this.cart.items.forEach(item => {
            this.buildItem(item, list)
        });

        const summary = this.addElement(contentDiv, "div", "cart-summary");
        this.addElement(summary, "span", "", "Total");
        this.addElement(summary, "span", "cart-total", `$${this.cart.total.toFixed(2)}`);
        this.addButton(summary, "btn btn-quiet", "Clear cart", () => this.clearCart());
    }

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

    addButton(parent, classes, text, onClick)
    {
        const button = this.addElement(parent, "button", classes, text);
        button.type = "button";
        button.addEventListener("click", onClick);
        return button;
    }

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





document.addEventListener('DOMContentLoaded', () => {
    cartService = new ShoppingCartService();

    if(userService.isLoggedIn())
    {
        cartService.loadCart();
    }

});

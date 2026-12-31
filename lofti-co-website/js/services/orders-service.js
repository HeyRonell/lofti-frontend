// Loads past orders and shows them under the profile.

let ordersService;

class OrdersService
{
    // GET /orders, then builds the list; scroll is true when we came from "View order history"
    loadOrders(scroll)
    {
        // the photos have to be ready first, or every product would show the placeholder
        productService.photosLoaded
            .then(() => axios.get(`${config.baseUrl}/orders`))
            .then(response => this.showOrders(response.data))
            .catch(error => this.showProblem())
            .then(() => {
                if(scroll) document.getElementById("order-history")?.scrollIntoView();
            });
    }

    showOrders(orders)
    {
        const section = document.getElementById("order-history");

        // they may have left the profile while it was loading
        if(!section) return;

        section.innerHTML = "";
        cartService.addElement(section, "h2", "", "Order history");

        if(orders.length === 0)
        {
            cartService.addElement(section, "p", "", "You haven't ordered anything yet.");
            return;
        }

        orders.forEach((order, index) => this.buildOrder(section, order, index === 0));
    }

    showProblem()
    {
        const section = document.getElementById("order-history");
        if(!section) return;

        section.innerHTML = "";
        cartService.addElement(section, "h2", "", "Order history");
        cartService.addElement(section, "p", "", "Your orders didn't load. Refresh the page to try again.");
    }

    // one order; clicking the top line opens and closes it
    buildOrder(parent, details, isOpen)
    {
        const { order, products, total } = details;

        const box = cartService.addElement(parent, "details", "order");
        box.open = isOpen;

        const top = cartService.addElement(box, "summary");
        const info = cartService.addElement(top, "span", "order-info");
        cartService.addElement(info, "strong", "", this.formatDate(order.date));
        cartService.addElement(info, "span", "", `Order #${this.makeOrderNumber(order.orderId)}`);
        cartService.addElement(top, "span", "price", `$${total.toFixed(2)}`);

        products.forEach(item => {
            // show the price they paid, even if the product costs more or less now
            const product = { ...item.product, price: item.salesPrice };
            cartService.buildItem({ product: product, quantity: item.quantity, lineTotal: item.lineTotal }, box);
        });

        cartService.addElement(box, "p", "order-address", `Sent to ${cartService.formatAddress(order)}`);
    }

    // turns 2026-12-30T16:20:00 into December 30, 2026
    formatDate(date)
    {
        return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    }

    // turns the real order ID into an 11-digit number that looks random, like 58271828183
    // the same order always gets the same number, so it matches everywhere
    makeOrderNumber(orderId)
    {
        return 10000000000 + (orderId * 48271828183) % 90000000000;
    }
}

// create the service when the page loads
document.addEventListener("DOMContentLoaded", () => {
    ordersService = new OrdersService();
});

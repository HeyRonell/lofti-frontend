// Loads and saves the profile.

let profileService;

class ProfileService
{
    // true if the profile was opened from the cart, so saving goes back there
    fromCart = false;

    // GET /profile, then fills in the form
    loadProfile(fromCart, showOrders = false)
    {
        this.fromCart = fromCart;
        const url = `${config.baseUrl}/profile`;

        axios.get(url)
             .then(response => {
                 const options = {
                     fromCart: fromCart,
                     hasOrders: !fromCart,
                     saveText: fromCart ? "Save and return to cart" : "Save profile"
                 };

                 templateBuilder.build("profile", options, "main", () => {
                     // set the values here so names like O'Brien show correctly
                     document.querySelectorAll("#content input").forEach(input => {
                         input.value = response.data[input.id] ?? "";
                     });

                     window.scrollTo(0, 0);

                     // the order history goes under the form, but not in the middle of a checkout
                     if(!fromCart) ordersService.loadOrders(showOrders);
                 });
             })
             .catch(error => {
                 const data = {
                     error: "Your profile didn't load. Try logging in again."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }

    // PUT /profile, then shows a message
    updateProfile(profile)
    {

        const url = `${config.baseUrl}/profile`;

        axios.put(url, profile)
             .then(response => {
                 // the greeting at the top uses the first name
                 userService.setFirstName(response.data.firstName);

                 const data = {
                     message: "Profile saved."
                 };

                 templateBuilder.append("message", data, "errors")

                 // back to the cart to finish the order
                 if(this.fromCart) cartService.openCart();
             })
             .catch(error => {
                 const data = {
                     error: "Your profile wasn't saved. Try again."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }
}

// create the service when the page loads
document.addEventListener("DOMContentLoaded", () => {
   profileService = new ProfileService();
});

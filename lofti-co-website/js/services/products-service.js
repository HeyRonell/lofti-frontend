// Searches for products and keeps track of the filters.

let productService;

class ProductService {

    // names of the photos we have
    photos = [];


    // the filters chosen right now (undefined means not chosen)
    filter = {
        cat: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        subCategory: undefined,
        // turns the filters into the end of a URL, like ?cat=1&maxPrice=50
        queryString: () => {
            let qs = "";
            if(this.filter.cat){ qs = `cat=${this.filter.cat}`; }
            if(this.filter.minPrice)
            {
                const minP = `minPrice=${this.filter.minPrice}`;
                if(qs.length>0) {   qs += `&${minP}`; }
                else { qs = minP; }
            }
            if(this.filter.maxPrice)
            {
                const maxP = `maxPrice=${this.filter.maxPrice}`;
                if(qs.length>0) {   qs += `&${maxP}`; }
                else { qs = maxP; }
            }
            if(this.filter.subCategory)
            {
                const sub = `subCategory=${this.filter.subCategory}`;
                if(qs.length>0) {   qs += `&${sub}`; }
                else { qs = sub; }
            }

            return qs.length > 0 ? `?${qs}` : "";
        }
    }

    // the chosen type, like Jeans (see productTypes in filter.js)
    type = undefined;

    // the words from the search box (see search.js)
    searchText = undefined;

    // runs once, when the service is created
    constructor() {

        //load list of photos into memory
        // search() waits for this, or every product would look like it has no photo
        this.photosLoaded = axios.get("./images/products/photos.json")
            .then(response => {
                this.photos = response.data;
            });
    }

    // true if we have this photo
    hasPhoto(photo){
        return this.photos.filter(p => p == photo).length > 0;
    }

    // the add methods save a filter, or clear it if nothing was chosen
    addCategoryFilter(cat)
    {
        if(cat == 0) this.clearCategoryFilter();
        else this.filter.cat = cat;
    }
    addMinPriceFilter(price)
    {
        if(price == 0 || price == "") this.clearMinPriceFilter();
        else this.filter.minPrice = price;
    }
    addMaxPriceFilter(price)
    {
        if(price === "") this.clearMaxPriceFilter();
        else this.filter.maxPrice = price;
    }
    addSubcategoryFilter(subCategory)
    {
        if(subCategory == "") this.clearSubCategoryFilter();
        else this.filter.subCategory = subCategory;
    }

    // the clear methods remove a filter
    clearCategoryFilter()
    {
        this.filter.cat = undefined;
    }
    clearMinPriceFilter()
    {
        this.filter.minPrice = undefined;
    }
    clearMaxPriceFilter()
    {
        this.filter.maxPrice = undefined;
    }
    clearSubCategoryFilter()
    {
        this.filter.subCategory = undefined;
    }

    // removes every filter
    clearFilters()
    {
        this.type = undefined;
        this.searchText = undefined;
        this.clearCategoryFilter();
        this.clearMinPriceFilter();
        this.clearMaxPriceFilter();
        this.clearSubCategoryFilter();
    }

    // the photo to show, or a placeholder if the product doesn't have one
    getPhoto(photo)
    {
        return this.hasPhoto(photo) ? photo : "no-image.jpg";
    }

    // true on All clothing when nothing is filtered, so the featured rows show instead of every product
    showsFeatured()
    {
        return !this.type && !this.searchText && this.filter.queryString() === "";
    }

    // GET /products with the filters, then shows the results
    search()
    {
        const url = `${config.baseUrl}/products${this.filter.queryString()}`;

        this.photosLoaded
             .then(() => axios.get(url))
             .then(response => {
                 const data = {};
                 data.products = response.data;

                 // the API doesn't know about types, so pick those out here
                 if(this.type)
                 {
                     data.products = data.products.filter(product => getType(product) === this.type);
                 }

                 // the API can't search by name, so do that here too
                 if(this.searchText)
                 {
                     data.products = findMatches(data.products, this.searchText);
                 }

                 data.products.forEach(product => {
                     product.imageUrl = this.getPhoto(product.imageUrl);
                     product.displayPrice = product.price.toFixed(2);

                     // blanks are fine, but the template can't handle null
                     product.description = product.description ?? "";
                     product.subCategory = product.subCategory ?? "";
                     product.colorValue = colors[product.subCategory] ?? "transparent";

                     // products with sizes need one picked before they can go in the cart
                     product.sizes = getSizes(product);
                     product.sizeStyle = hasSizeList(product) ? "size-list" : "";

                     // a list already says "Choose a size" above the button
                     const askFirst = product.sizes.length > 0 && !hasSizeList(product);
                     product.buttonText = askFirst ? "Choose a size" : "Add to cart";
                 })

                 const count = data.products.length;
                 document.getElementById("results-count").innerText = count === 1 ? "1 item" : `${count} items`;

                 // the featured rows are stacked, so they can't use the product grid
                 const featured = this.showsFeatured() && count > 0;
                 document.getElementById("content").classList.toggle("content", !featured);

                 if(featured)
                 {
                     showFeatured(data.products);
                     return;
                 }

                 // the empty page has different words for a search
                 data.searching = this.searchText !== undefined;
                 data.filtering = !data.searching;

                 const template = count > 0 ? 'product' : 'no-results';
                 templateBuilder.build(template, data, 'content', this.enableButtons);

             })
            .catch(error => {

                const data = {
                    error: "Searching products failed."
                };

                templateBuilder.append("error", data, "errors")
            });
    }

    // shows the Add to cart buttons only when logged in
    enableButtons()
    {
        const loggedIn = userService.isLoggedIn();

        document.querySelectorAll(".add-button").forEach(button => {
            button.classList.toggle("hidden", !loggedIn);
        });

        const note = document.getElementById("login-note");
        if(note) note.classList.toggle("hidden", loggedIn);
    }

}


// create the service when the page loads
document.addEventListener('DOMContentLoaded', () => {
    productService = new ProductService();

});

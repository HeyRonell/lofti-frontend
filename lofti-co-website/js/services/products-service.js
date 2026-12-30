let productService;

class ProductService {

    photos = [];


    filter = {
        cat: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        subCategory: undefined,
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

    constructor() {

        //load list of photos into memory
        // search() waits for this, or every product would look like it has no photo
        this.photosLoaded = axios.get("./images/products/photos.json")
            .then(response => {
                this.photos = response.data;
            });
    }

    hasPhoto(photo){
        return this.photos.filter(p => p == photo).length > 0;
    }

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

    clearFilters()
    {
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

    search()
    {
        const url = `${config.baseUrl}/products${this.filter.queryString()}`;

        this.photosLoaded
             .then(() => axios.get(url))
             .then(response => {
                 const data = {};
                 data.products = response.data;

                 data.products.forEach(product => {
                     product.imageUrl = this.getPhoto(product.imageUrl);
                     product.displayPrice = product.price.toFixed(2);
                 })

                 const count = data.products.length;
                 document.getElementById("results-count").innerText = count === 1 ? "1 item" : `${count} items`;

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


document.addEventListener('DOMContentLoaded', () => {
    productService = new ProductService();

});

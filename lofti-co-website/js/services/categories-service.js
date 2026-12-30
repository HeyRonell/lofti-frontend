// Gets the categories from the API.

let categoryService;

class CategoryService {


    // GET /categories, then passes the list to callback
    getAllCategories(callback)
    {
        const url = `${config.baseUrl}/categories`;

        return axios.get(url)
            .then(response => {
                callback(response.data);
            })
            .catch(error => {

                const data = {
                    error: "Loading categories failed."
                };

                templateBuilder.append("error", data, "errors")
            });
    }
}

// create the service when the page loads
document.addEventListener('DOMContentLoaded', () => {
    categoryService = new CategoryService();
});

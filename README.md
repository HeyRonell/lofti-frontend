# Lofti Co. Website

This is the website for Lofti Co., an online clothing store that sells tops, bottoms and shoes. Shoppers can browse, search, fill a cart and check out.

The products, accounts, carts and orders come from the API I built with Java and Spring Boot: [Lofti-CC](https://github.com/HeyRonell/Lofti-CC). **The API needs to be running for the website to work.**

It's part of my solo capstone project for Year Up United's Software Career Pathway.

![Lofti Co. home page with header art, clothing type buttons and featured tops](docs/screenshots/home.png)

## What you can do

- **Create an account** or log in
- **Browse** featured items for each category, or open a category to see everything in it
- **Shop by type** with photo buttons for 13 types of clothing, like outerwear, jeans and boots
- **Search** by name, color or type, with suggestions as you type
- **Filter** by color and price
- **Fill a cart** that is still there the next time you log in
- **Check out** and see your order confirmation
- **Look back at past orders** under your profile
- **Update your profile**, which sets your shipping address and the name in the greeting

It works on phones, tablets and computers. The small animations turn off for people who prefer less motion.

## Screenshots

**Searching**

![Search suggestions with photos and prices for the word jacket](docs/screenshots/search.png)

**Shopping cart**

![Shopping cart with two items and the shipping address](docs/screenshots/cart.png)

**On a phone**

![The home page, featured tops and cart on a phone](docs/screenshots/phone.png)

## Run it yourself

1. Set up and start the API first. The steps are in the [Lofti-CC README](https://github.com/HeyRonell/Lofti-CC#run-it-yourself).
2. Clone this repository and open it in IntelliJ.
3. Open the `lofti-co-website` folder, right-click `index.html` and choose **Open In > Browser**.

You can create your own account, or log in with one of the sample accounts. The password for all of them is `password`.

| Username | Role |
|---|---|
| `george` | Shopper, with items already in the cart |
| `user` | Shopper |
| `admin` | Admin, but the website looks the same as it does for a shopper |

The website doesn't have admin pages yet. The [API](https://github.com/HeyRonell/Lofti-CC) already lets admins manage products and categories, which you can try in Insomnia or Swagger.

If the products don't load, check that the API is running at `http://localhost:8080`. If yours uses a different address, change it in `js/config.js`.

## Built with

- HTML, CSS and JavaScript
- Bootstrap for layout basics
- Axios for sending requests to the API
- Mustache for the page templates

## Project structure

```text
lofti-frontend/
├── docs/screenshots/            # pictures used in this README
└── lofti-co-website/
    ├── index.html               # the page that loads everything else
    ├── css/
    │   ├── main.css             # the store's design
    │   └── animations.css       # small animations
    ├── js/
    │   ├── application.js       # opens pages and responds to clicks
    │   ├── filter.js            # header art, featured rows, clothing types and filters
    │   ├── search.js            # the search box and suggestions
    │   ├── config.js            # the address of the API
    │   ├── template-builder.js  # fills the templates with data
    │   └── services/            # send requests to the API
    ├── templates/               # the HTML for each part of the page
    └── images/                  # header art and product photos
```

## How it was made

The class provided a plain starter website. The new design is inspired by UNIQLO.

The changes to the website's HTML, CSS and JavaScript were written by Claude, an AI assistant. I directed the design, chose the photos and tested each change. My own code is in the [API](https://github.com/HeyRonell/Lofti-CC).

## Credits

Product and header photos come from the class starter files, [Unsplash](https://unsplash.com) and [Pexels](https://www.pexels.com).

## Author

Ronell Bautista | [GitHub](https://github.com/HeyRonell)

# BasketBloom — five-page supermarket website

A responsive static website built with HTML, CSS and vanilla JavaScript. It is a fictional portfolio/demo project, not a live supermarket or e-commerce store.

## Pages

- `index.html` — homepage, categories, featured products and daily offers
- `shop.html` — 20-product catalogue with search, category filters and sorting
- `offers.html` — three daily rotating promotional cards
- `about.html` — example supermarket story, mission and values
- `contact.html` — configurable business details, Google Maps embed and WhatsApp enquiry form

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension. No build process, npm packages, database or backend is required.

## Important: configure the demo before publishing

Open `js/products.js` and edit `window.BB_CONFIG`:

- `whatsappNumber`: business WhatsApp number in international digits-only format (India example: `91XXXXXXXXXX`). Do not include `+`, spaces or dashes.
- `phone`: public store phone number.
- `email`: public store email address.
- `address`: real store address.
- `hours`: correct opening hours.
- `mapsQuery`: exact address or Google Maps search query.

The WhatsApp buttons intentionally show a setup alert until a valid number is entered. Use a number authorised by the business owner; do not publish a personal number without permission.

## Products and prices

Edit `window.BB_PRODUCTS` in `js/products.js`. Each product has an `id`, `name`, `category`, `price`, `unit`, `image` and `description`. Prices in the included data are illustrative examples; verify real prices and availability before publishing.

## Daily offers

Edit `window.BB_OFFERS` in `js/products.js` to change promotion wording, discount, description, code, tone and icon. The website displays three offers per day and rotates through the list based on the visitor's local calendar date. It is a front-end rotation, not a scheduled offer-management system. There is no checkout or automatic discount application.

## WhatsApp ordering flow

There is no cart, checkout, payment gateway, customer account or online ordering database. Product buttons open WhatsApp with a prepared enquiry. The contact form validates in the browser and prepares a WhatsApp message; it does not email or save submissions.

## Product images

The product photographs use remote Unsplash image URLs, so an internet connection is required to load them. `images/product-placeholder.svg` is a local fallback image if a remote image fails. Replace the remote image URLs with licensed or business-owned images before a commercial launch.

## Folder structure

```text
basketbloom/
├── index.html
├── shop.html
├── offers.html
├── about.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── products.js
│   ├── main.js
│   ├── shop.js
│   └── contact.js
├── images/
│   └── product-placeholder.svg
└── README.md
```

## Before using for a real business

Replace all demo text, example prices, sample offers, placeholder contact details and imagery. Confirm the supermarket's authority to publish its phone number, WhatsApp number, address, offers and product information. Add a privacy notice if collecting any personal information through additional services.

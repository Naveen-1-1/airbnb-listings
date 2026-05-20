# SF Airbnb Listings

A web page that displays San Francisco Airbnb listings loaded from a JSON file using JavaScript and the Fetch API.

## Live deployment

**[https://mellow-sunflower-bc95f9.netlify.app/](https://mellow-sunflower-bc95f9.netlify.app/)**

## Features

- Loads listing data with `fetch` and `async`/`await` from `airbnb_sf_listings_500.json`
- Displays the **first 50 listings**
- Each listing card shows:
  - Listing name
  - Description
  - Amenities
  - Host name and photo
  - Price
  - Thumbnail image
- **Creative addition:** sort listings by price (low to high / high to low), rating, or number of reviews

## Run locally

The page must be served over HTTP (opening `index.html` directly will not work because of `fetch`):

```bash
npx serve .
```

Then open the URL shown in the terminal.

## Project structure

```
airbnb-listings/
├── index.html
├── css/main.css
├── js/main.js
├── airbnb_sf_listings_500.json
└── README.md
```

## Technologies

- HTML, CSS, JavaScript
- Bootstrap 5
- Fetch API

## Data

Listing data is provided in `airbnb_sf_listings_500.json` (San Francisco Airbnb listings).

function stripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || "";
}

function truncate(text, maxLength = 180) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}

function parseAmenities(amenitiesStr) {
  try {
    return JSON.parse(amenitiesStr);
  } catch {
    return [];
  }
}

function parsePrice(priceStr) {
  return parseFloat(String(priceStr).replace(/[^0-9.]/g, "")) || 0;
}

function formatAmenities(amenities) {
  const maxShown = 6;
  const shown = amenities.slice(0, maxShown);
  const badges = shown
    .map((a) => `<span class="badge text-bg-light amenity-badge">${a}</span>`)
    .join("");
  const more =
    amenities.length > maxShown
      ? `<span class="badge text-bg-secondary amenity-badge">+${amenities.length - maxShown} more</span>`
      : "";
  return badges + more;
}

function MainModule(listingsID = "#listings") {
  const me = {};
  me.listings = [];

  const listingsElement = document.querySelector(listingsID);
  const sortSelect = document.querySelector("#sort-by");

  function getListingCode(listing) {
    const description = truncate(stripHtml(listing.description || ""));
    const amenities = parseAmenities(listing.amenities);
    const superhostBadge =
      listing.host_is_superhost === "t"
        ? '<span class="badge text-bg-danger ms-1">Superhost</span>'
        : "";

    return `<div class="col-md-4 col-12 mb-4">
  <div class="listing card h-100">
    <img
      src="${listing.picture_url}"
      class="card-img-top listing-img"
      alt="${listing.name}"
    />
    <div class="card-body d-flex flex-column">
      <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
        <h5 class="card-title listing-title">${listing.name}</h5>
        <span class="listing-price fw-bold text-nowrap">${listing.price}</span>
      </div>
      <p class="card-text listing-description flex-grow-1">${description}</p>
      <div class="amenities mb-3">${formatAmenities(amenities)}</div>
      <div class="host-row mt-auto">
        <img
          src="${listing.host_thumbnail_url}"
          alt="${listing.host_name}"
          class="host-avatar"
        />
        <div>
          <span class="host-name">Hosted by ${listing.host_name}</span>
          ${superhostBadge}
        </div>
      </div>
    </div>
  </div>
</div>`;
  }

  function sortListings(listings, sortKey) {
    const sorted = [...listings];
    switch (sortKey) {
      case "price-asc":
        return sorted.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
      case "price-desc":
        return sorted.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
      case "rating-desc":
        return sorted.sort(
          (a, b) =>
            (b.review_scores_rating || 0) - (a.review_scores_rating || 0),
        );
      case "reviews-desc":
        return sorted.sort(
          (a, b) => (b.number_of_reviews || 0) - (a.number_of_reviews || 0),
        );
      default:
        return sorted;
    }
  }

  function redraw(listings) {
    listingsElement.innerHTML = listings.map(getListingCode).join("\n");
  }

  function applySort() {
    const sortKey = sortSelect ? sortSelect.value : "default";
    redraw(sortListings(me.listings, sortKey));
  }

  async function loadData() {
    const res = await fetch("./airbnb_sf_listings_500.json");
    const listings = await res.json();
    me.listings = listings.slice(0, 50);
    applySort();
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", applySort);
  }

  me.redraw = redraw;
  me.loadData = loadData;

  return me;
}

const main = MainModule();
main.loadData();

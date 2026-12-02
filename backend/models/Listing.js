let listings = [
  { id: 1, title: "Nile View Apartment", pricePerNight: 85 },
  { id: 2, title: "Beach House", pricePerNight: 140 },
  { id: 3, title: "Desert Eco-Lodge", pricePerNight: 60 },
];

let nextId = 4;

export function getAllListings() {
  return listings;
}

export function getListingById(id) {
  return listings.find((listing) => listing.id === id);
}

export function addListing(data) {
  const listing = {
    id: nextId++,
    title: data.title,
    pricePerNight: data.pricePerNight,
  };

  listings.push(listing);
  return listing;
}

export function updateListing(id, data) {
  const listing = getListingById(id);

  if (listing) {
    listing.title = data.title;
    listing.pricePerNight = data.pricePerNight;
  }

  return listing;
}

export function removeListing(id) {
  const listing = getListingById(id);

  if (listing) {
    listings = listings.filter((item) => item.id !== id);
  }

  return listing;
}

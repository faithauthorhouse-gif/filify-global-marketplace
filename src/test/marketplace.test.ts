import { describe, expect, it } from "vitest";

import { filterListings, listings, paginateListings } from "@/lib/marketplace";

describe("illustrative marketplace", () => {
  it("keeps the requested country order and separates regional listings", () => {
    expect(listings.map((listing) => listing.country)).toEqual([
      "Nigeria", "Ghana", "Grenada", "Côte d’Ivoire", "Jamaica", "Cameroon", "Guyana",
      "Kenya", "Ethiopia", "Trinidad & Tobago", "Tanzania", "Barbados", "Uganda", "Belize",
      "Madagascar", "Senegal", "Dominica", "South Africa", "Saint Lucia", "Guinea-Bissau",
    ]);
    expect(filterListings(listings, { region: "Caribbean" })).toHaveLength(8);
  });

  it("combines search, country, commodity and supplier-type filters", () => {
    const results = filterListings(listings, {
      q: "cocoa",
      country: "Nigeria",
      region: "Africa",
      commodity: "Cocoa",
      supplierType: "Exporter · illustrative",
    });
    expect(results.map((listing) => listing.id)).toEqual(["sample-01"]);
    expect(filterListings(listings, { q: "no such commodity" })).toEqual([]);
  });

  it("shows no more than 15 profiles per page and preserves the remaining five", () => {
    expect(paginateListings(listings, 1, 15)).toHaveLength(15);
    expect(paginateListings(listings, 2, 15).map((listing) => listing.country)).toEqual([
      "Senegal", "Dominica", "South Africa", "Saint Lucia", "Guinea-Bissau",
    ]);
  });
});
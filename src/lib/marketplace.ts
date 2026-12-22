export type MarketRegion = "Africa" | "Caribbean";

export interface Listing {
  id: string;
  region: MarketRegion;
  country: string;
  city: string;
  flag: string;
  supplierName: string;
  supplierType: string;
  category: string;
  commodity: string;
  image: string;
  grade: string;
  specifications: string;
  fobPrice: string;
  moq: string;
  verification: string;
}

export interface ListingFilters {
  q?: string | undefined;
  country?: string | undefined;
  region?: string | undefined;
  commodity?: string | undefined;
  supplierType?: string | undefined;
}

const notProvided = "Not supplied in this illustrative listing";

export const listings: Listing[] = [
  { id: "sample-01", region: "Africa", country: "Nigeria", city: "City not supplied", flag: "🇳🇬", supplierName: "Illustrative supplier 01", supplierType: "Exporter · illustrative", category: "Cocoa", commodity: "Cocoa beans", image: "/filify-cocoa.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-02", region: "Africa", country: "Ghana", city: "City not supplied", flag: "🇬🇭", supplierName: "Illustrative supplier 02", supplierType: "Producer · illustrative", category: "Nuts and Oils", commodity: "Shea nuts and oil", image: "/filify-nuts-oils.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-03", region: "Caribbean", country: "Grenada", city: "City not supplied", flag: "🇬🇩", supplierName: "Illustrative supplier 03", supplierType: "Cooperative · illustrative", category: "Spices and Botanicals", commodity: "Nutmeg and mace", image: "/filify-spices-botanicals.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-04", region: "Africa", country: "Côte d’Ivoire", city: "City not supplied", flag: "🇨🇮", supplierName: "Illustrative supplier 04", supplierType: "Exporter · illustrative", category: "Cocoa", commodity: "Cocoa beans", image: "/filify-cocoa.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-05", region: "Caribbean", country: "Jamaica", city: "City not supplied", flag: "🇯🇲", supplierName: "Illustrative supplier 05", supplierType: "Producer · illustrative", category: "Tropical Fruits", commodity: "Mango and tropical fruit", image: "/filify-tropical-fruits.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-06", region: "Africa", country: "Cameroon", city: "City not supplied", flag: "🇨🇲", supplierName: "Illustrative supplier 06", supplierType: "Processor · illustrative", category: "Roots and Tubers", commodity: "Cassava roots", image: "/filify-roots-tubers.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-07", region: "Caribbean", country: "Guyana", city: "City not supplied", flag: "🇬🇾", supplierName: "Illustrative supplier 07", supplierType: "Exporter · illustrative", category: "Tropical Fruits", commodity: "Pineapple and tropical fruit", image: "/filify-tropical-fruits.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-08", region: "Africa", country: "Kenya", city: "City not supplied", flag: "🇰🇪", supplierName: "Illustrative supplier 08", supplierType: "Cooperative · illustrative", category: "Coffee and Tea", commodity: "Coffee beans and tea", image: "/filify-coffee-tea.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-09", region: "Africa", country: "Ethiopia", city: "City not supplied", flag: "🇪🇹", supplierName: "Illustrative supplier 09", supplierType: "Producer · illustrative", category: "Coffee and Tea", commodity: "Coffee beans", image: "/filify-coffee-tea.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-10", region: "Caribbean", country: "Trinidad & Tobago", city: "City not supplied", flag: "🇹🇹", supplierName: "Illustrative supplier 10", supplierType: "Processor · illustrative", category: "Spices and Botanicals", commodity: "Cocoa and botanical spices", image: "/filify-spices-botanicals.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-11", region: "Africa", country: "Tanzania", city: "City not supplied", flag: "🇹🇿", supplierName: "Illustrative supplier 11", supplierType: "Exporter · illustrative", category: "Nuts and Oils", commodity: "Cashew nuts", image: "/filify-nuts-oils.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-12", region: "Caribbean", country: "Barbados", city: "City not supplied", flag: "🇧🇧", supplierName: "Illustrative supplier 12", supplierType: "Producer · illustrative", category: "Tropical Fruits", commodity: "Citrus and tropical fruit", image: "/filify-tropical-fruits.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-13", region: "Africa", country: "Uganda", city: "City not supplied", flag: "🇺🇬", supplierName: "Illustrative supplier 13", supplierType: "Cooperative · illustrative", category: "Coffee and Tea", commodity: "Coffee and tea leaves", image: "/filify-coffee-tea.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-14", region: "Caribbean", country: "Belize", city: "City not supplied", flag: "🇧🇿", supplierName: "Illustrative supplier 14", supplierType: "Exporter · illustrative", category: "Roots and Tubers", commodity: "Cassava and yams", image: "/filify-roots-tubers.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-15", region: "Africa", country: "Madagascar", city: "City not supplied", flag: "🇲🇬", supplierName: "Illustrative supplier 15", supplierType: "Producer · illustrative", category: "Spices and Botanicals", commodity: "Vanilla and botanicals", image: "/filify-spices-botanicals.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-16", region: "Africa", country: "Senegal", city: "City not supplied", flag: "🇸🇳", supplierName: "Illustrative supplier 16", supplierType: "Processor · illustrative", category: "Nuts and Oils", commodity: "Groundnuts and oil", image: "/filify-nuts-oils.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-17", region: "Caribbean", country: "Dominica", city: "City not supplied", flag: "🇩🇲", supplierName: "Illustrative supplier 17", supplierType: "Cooperative · illustrative", category: "Tropical Fruits", commodity: "Banana and tropical fruit", image: "/filify-tropical-fruits.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-18", region: "Africa", country: "South Africa", city: "City not supplied", flag: "🇿🇦", supplierName: "Illustrative supplier 18", supplierType: "Exporter · illustrative", category: "Roots and Tubers", commodity: "Sweet potatoes", image: "/filify-roots-tubers.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-19", region: "Caribbean", country: "Saint Lucia", city: "City not supplied", flag: "🇱🇨", supplierName: "Illustrative supplier 19", supplierType: "Producer · illustrative", category: "Tropical Fruits", commodity: "Mango and tropical fruit", image: "/filify-tropical-fruits.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
  { id: "sample-20", region: "Africa", country: "Guinea-Bissau", city: "City not supplied", flag: "🇬🇼", supplierName: "Illustrative supplier 20", supplierType: "Cooperative · illustrative", category: "Cocoa", commodity: "Cocoa beans", image: "/filify-cocoa.webp", grade: notProvided, specifications: notProvided, fobPrice: notProvided, moq: notProvided, verification: "Not performed" },
];

export function getListingById(id: string): Listing | undefined {
  return listings.find((listing) => listing.id === id);
}

export function filterListings(source: Listing[], filters: ListingFilters): Listing[] {
  const query = filters.q?.trim().toLocaleLowerCase();
  return source.filter((listing) => {
    const matchesQuery = !query || [
      listing.country,
      listing.supplierName,
      listing.supplierType,
      listing.category,
      listing.commodity,
      listing.region,
    ].some((value) => value.toLocaleLowerCase().includes(query));
    return matchesQuery
      && (!filters.country || listing.country === filters.country)
      && (!filters.region || listing.region === filters.region)
      && (!filters.commodity || listing.category === filters.commodity)
      && (!filters.supplierType || listing.supplierType === filters.supplierType);
  });
}

export function paginateListings(source: Listing[], page: number, pageSize: number): Listing[] {
  const safePage = Number.isFinite(page) ? Math.max(1, Math.trunc(page)) : 1;
  const safePageSize = Number.isFinite(pageSize) ? Math.max(1, Math.trunc(pageSize)) : 15;
  const start = (safePage - 1) * safePageSize;
  return source.slice(start, start + safePageSize);
}
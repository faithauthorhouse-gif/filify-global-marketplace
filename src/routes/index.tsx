import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Compass,
  FileCheck2,
  Globe2,
  Handshake,
  Leaf,
  LockKeyhole,
  Search,
  ShieldAlert,
  Sparkles,
  Sprout,
} from "lucide-react";
import { z } from "zod";

import { EnquiryDialog } from "@/components/EnquiryDialog";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  filterListings,
  listings,
  paginateListings,
  type Listing,
} from "@/lib/marketplace";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const searchSchema = z.object({
  q: z.string().optional(),
  country: z.string().optional(),
  region: z.string().optional(),
  commodity: z.string().optional(),
  supplierType: z.string().optional(),
  page: z.coerce.number().int().catch(1).optional(),
});

type SearchPatch = {
  q?: string | undefined;
  country?: string | undefined;
  region?: string | undefined;
  commodity?: string | undefined;
  supplierType?: string | undefined;
  page?: number;
};

const PAGE_SIZE = 15;
const categories = [
  "Cocoa",
  "Nuts and Oils",
  "Tropical Fruits",
  "Roots and Tubers",
  "Coffee and Tea",
  "Spices and Botanicals",
];
const supplierTypes = Array.from(new Set(listings.map((listing) => listing.supplierType)));
const countries = listings.map((listing) => listing.country);

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Filify — Global Agricultural Trade, Made Simpler" },
      {
        name: "description",
        content:
          "Explore clearly labelled illustrative agricultural supplier profiles across Africa and the Caribbean with Filify’s structured trade marketplace concept.",
      },
      { property: "og:title", content: "Filify — Global Agricultural Trade, Made Simpler" },
      {
        property: "og:description",
        content: "Discover agricultural markets across Africa and the Caribbean with Filify.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryListing, setEnquiryListing] = useState<Listing | null>(null);

  const updateFilters = (patch: SearchPatch) => {
    void navigate({
      search: (previous) => ({
        ...previous,
        ...patch,
        page: patch.page ?? 1,
      }),
    });
  };
  const setPage = (page: number) => {
    void navigate({ search: (previous) => ({ ...previous, page }) });
  };

  const filtered = filterListings(listings, {
    q: search.q,
    country: search.country,
    region: search.region,
    commodity: search.commodity,
    supplierType: search.supplierType,
  });
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, search.page ?? 1), pageCount);
  const visibleListings = paginateListings(filtered, currentPage, PAGE_SIZE);
  const africanListings = visibleListings.filter((listing) => listing.region === "Africa");
  const caribbeanListings = visibleListings.filter((listing) => listing.region === "Caribbean");
  const africanSplit = Math.ceil(africanListings.length / 2);
  const hasFilters = Boolean(
    search.q || search.country || search.region || search.commodity || search.supplierType,
  );

  return (
    <>
      <SiteHeader mobileMenuOpen={mobileMenuOpen} onMobileMenuChange={setMobileMenuOpen} />
      <main>
        <section className="hero-shell" aria-labelledby="hero-title">
          <div className="hero container-shell">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> A clearer way to source</p>
              <h1 id="hero-title">Global Agricultural Trade. <em>Made Simpler.</em></h1>
              <p className="hero-description">
                Discover credible agricultural suppliers across Africa and the Caribbean, explore
                their products and connect through a structured trade platform.
              </p>
              <div className="hero-actions">
                <a className="button-primary hero-cta" href="#marketplace">
                  Explore Marketplace <ArrowRight size={17} aria-hidden="true" />
                </a>
                <span className="hero-note"><LockKeyhole size={14} /> A structured path to trade</span>
              </div>
              <div className="hero-stats" aria-label="Marketplace scope">
                <div><strong>20</strong><span>markets in scope</span></div>
                <div><strong>2</strong><span>connected regions</span></div>
                <div><strong>6</strong><span>commodity groups</span></div>
              </div>
            </div>
            <div className="hero-visual">
              <img
                src="/filify-hero-seaport.webp"
                alt="Illustrative container ship and cargo terminal at an international seaport"
                fetchPriority="high"
                width={1600}
                height={900}
                decoding="async"
              />
              <div className="hero-image-wash" />
              <div className="hero-image-label">
                <span className="hero-label-icon"><Sprout size={19} /></span>
                <span><small>From origin to opportunity</small><strong>Trade, with more clarity.</strong></span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </div>
              <div className="hero-floating-note"><span className="pulse-dot" /> Built for cross-border discovery</div>
            </div>
          </div>
        </section>

        <section id="marketplace" className="marketplace-section section-anchor" aria-labelledby="market-title">
          <div className="container-shell">
            <div className="market-heading">
              <div>
                <p className="eyebrow">Explore the marketplace <span className="eyebrow-line" /></p>
                <h2 id="market-title">A world of harvests,<br /><em>closer together.</em></h2>
              </div>
              <div className="market-intro">
                <p>Browse agricultural supply profiles from two richly connected regions.</p>
                <span className="sample-warning"><CircleHelp size={15} /> All 20 profiles are illustrative. No live suppliers or offers are represented.</span>
              </div>
            </div>

            <div className="filter-panel" aria-label="Marketplace search and filters">
              <label className="search-control">
                <span className="visually-hidden">Search products, countries or suppliers</span>
                <Search size={18} aria-hidden="true" />
                <input
                  aria-label="Search products, countries or suppliers"
                  type="search"
                  placeholder="Search products, countries or suppliers"
                  value={search.q ?? ""}
                  onChange={(event) => updateFilters({ q: event.currentTarget.value || undefined })}
                />
              </label>
              <FilterSelect
                id="filter-country"
                label="Country"
                value={search.country ?? "all"}
                options={countries}
                allLabel="All countries"
                onChange={(value) => updateFilters({ country: value === "all" ? undefined : value })}
              />
              <FilterSelect
                id="filter-region"
                label="Region"
                value={search.region ?? "all"}
                options={["Africa", "Caribbean"]}
                allLabel="All regions"
                onChange={(value) => updateFilters({ region: value === "all" ? undefined : value })}
              />
              <FilterSelect
                id="filter-commodity"
                label="Commodity"
                value={search.commodity ?? "all"}
                options={categories}
                allLabel="All commodities"
                onChange={(value) => updateFilters({ commodity: value === "all" ? undefined : value })}
              />
              <FilterSelect
                id="filter-supplier"
                label="Supplier type"
                value={search.supplierType ?? "all"}
                options={supplierTypes}
                allLabel="All supplier types"
                onChange={(value) => updateFilters({ supplierType: value === "all" ? undefined : value })}
              />
              {hasFilters && (
                <button className="clear-filters" onClick={() => updateFilters({ q: undefined, country: undefined, region: undefined, commodity: undefined, supplierType: undefined })}>
                  Clear filters
                </button>
              )}
            </div>

            <div className="market-results-bar">
              <p><strong>{filtered.length}</strong> illustrative {filtered.length === 1 ? "profile" : "profiles"}<span> · </span><span>{hasFilters ? "Filtered results" : "Africa + Caribbean"}</span></p>
              <span className="results-note"><ShieldAlert size={15} /> Verification not performed on sample profiles</span>
            </div>

            {visibleListings.length > 0 ? (
              <>
                <div className="market-mobile-groups">
                  <RegionGroup title="Africa" note="Across the continent" listings={africanListings} onEnquire={setEnquiryListing} />
                  <RegionGroup title="Caribbean" note="Across the islands & mainland" listings={caribbeanListings} onEnquire={setEnquiryListing} />
                </div>
                <div className="market-desktop-columns" aria-label="African, Caribbean, African supplier listings">
                  <div className="desktop-listing-column">
                    <RegionHeading title="Africa" note="West & Central" />
                    <div className="listing-stack">
                      {africanListings.slice(0, africanSplit).map((listing) => <ListingCard key={listing.id} listing={listing} onEnquire={setEnquiryListing} />)}
                    </div>
                  </div>
                  <div className="desktop-listing-column">
                    <RegionHeading title="Caribbean" note="Islands & mainland" />
                    <div className="listing-stack">
                      {caribbeanListings.map((listing) => <ListingCard key={listing.id} listing={listing} onEnquire={setEnquiryListing} />)}
                    </div>
                  </div>
                  <div className="desktop-listing-column">
                    <RegionHeading title="Africa" note="East & Southern" />
                    <div className="listing-stack">
                      {africanListings.slice(africanSplit).map((listing) => <ListingCard key={listing.id} listing={listing} onEnquire={setEnquiryListing} />)}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-results">
                <span><Search size={22} /></span>
                <h3>No matching profiles</h3>
                <p>Try a different country, commodity or search phrase.</p>
                <button className="button-secondary" onClick={() => updateFilters({ q: undefined, country: undefined, region: undefined, commodity: undefined, supplierType: undefined })}>Reset filters</button>
              </div>
            )}

            <nav className="pagination" aria-label="Marketplace pages">
              <button className="page-direction" onClick={() => setPage(currentPage - 1)} disabled={currentPage <= 1}>
                <ChevronLeft size={17} /> Previous
              </button>
              <div className="page-numbers">
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
                  <button
                    key={page}
                    className={page === currentPage ? "page-number page-number--active" : "page-number"}
                    aria-label={`Page ${page}`}
                    aria-current={page === currentPage ? "page" : undefined}
                    onClick={() => setPage(page)}
                  >{page}</button>
                ))}
              </div>
              <span className="page-status">Page {currentPage} of {pageCount}</span>
              <button className="page-direction" onClick={() => setPage(currentPage + 1)} disabled={currentPage >= pageCount}>
                Next <ChevronRight size={17} />
              </button>
            </nav>
            <p className="listing-disclaimer">Illustrative content only. Supplier names, locations, grades, specifications, prices, minimum orders and verification are not supplied or represented as real.</p>
          </div>
        </section>

        <section id="verify" className="verify-section section-anchor" aria-labelledby="verify-title">
          <div className="container-shell verify-grid">
            <div className="verify-copy">
              <p className="eyebrow eyebrow--light">Confidence begins with clarity</p>
              <h2 id="verify-title">A stronger signal<br />for every <em>partnership.</em></h2>
              <p>Filify Verify is designed to give buyers a clearer view of business identity, documentation and supply information before a conversation moves forward.</p>
              <span className="feature-status"><span /> Concept preview · no verification checks are performed</span>
            </div>
            <div className="verify-card">
              <div className="verify-card-top"><span className="verify-icon"><FileCheck2 size={20} /></span><span>Filify Verify <small>Designed verification journey</small></span><LockKeyhole size={18} /></div>
              <div className="verify-check-row"><span className="verify-check-icon"><Check size={15} /></span><span><strong>Business identity</strong><small>Company details and registration</small></span><b>Planned</b></div>
              <div className="verify-check-row"><span className="verify-check-icon"><Check size={15} /></span><span><strong>Trade documents</strong><small>Reviewed with clear expiry dates</small></span><b>Planned</b></div>
              <div className="verify-check-row"><span className="verify-check-icon"><Check size={15} /></span><span><strong>Supply information</strong><small>Product and origin details</small></span><b>Planned</b></div>
              <p className="verify-card-foot">This preview does not verify identities, documents or supply.</p>
            </div>
          </div>
        </section>

        <section id="ai-browser" className="ai-browser-section section-anchor" aria-labelledby="browser-title">
          <div className="container-shell ai-browser-grid">
            <div className="ai-browser-copy">
              <p className="eyebrow">Research with more context</p>
              <h2 id="browser-title">Filify AI Browser</h2>
              <p>A future research companion for exploring markets, organizing trade questions and finding relevant context—without losing sight of what still needs human review.</p>
              <span className="feature-status feature-status--dark"><span /> Preview concept · no AI is connected</span>
            </div>
            <div className="browser-preview" aria-label="Illustrative preview of the Filify AI Browser">
              <div className="browser-window-bar"><span /><span /><span /><small>Filify AI Browser</small></div>
              <div className="browser-preview-content">
                <span className="browser-ai-mark"><Sparkles size={16} /> RESEARCH WORKSPACE</span>
                <p className="browser-question">What should I ask a cocoa supplier before requesting a quote?</p>
                <div className="browser-answer"><span className="answer-mark"><Sparkles size={15} /></span><p>Start with origin, crop season, grade definition and available documents. Confirm each detail directly with the supplier.</p></div>
                <div className="browser-source-note"><LockKeyhole size={13} /> Illustrative example · not generated by a live AI</div>
              </div>
            </div>
          </div>
        </section>

        <section id="sheila" className="sheila-section section-anchor" aria-labelledby="sheila-title">
          <div className="container-shell sheila-inner">
            <div className="sheila-icon"><Compass size={27} /></div>
            <div><p className="eyebrow">On the horizon</p><h2 id="sheila-title">Meet Sheila AI</h2><p>A forthcoming trade guide, designed to help people navigate the steps between discovery and a well-informed conversation.</p></div>
            <span className="coming-soon-pill">Forthcoming</span>
          </div>
        </section>

        <section id="secure-trade" className="workflow-section section-anchor" aria-labelledby="workflow-title">
          <div className="container-shell">
            <div className="section-heading-centered">
              <p className="eyebrow">Thoughtful by design</p>
              <h2 id="workflow-title">A more considered path to trade.</h2>
              <p>Discovery is only the beginning. Filify is designed to bring the next steps into clearer focus.</p>
            </div>
            <div className="workflow-steps">
              <WorkflowStep number="01" icon={<Globe2 size={20} />} title="Discover" text="Explore illustrative agricultural categories and regional markets." />
              <WorkflowStep number="02" icon={<Handshake size={20} />} title="Connect" text="Prepare informed questions and start a direct conversation." />
              <WorkflowStep number="03" icon={<FileCheck2 size={20} />} title="Align" text="Clarify documents, specifications and commercial terms together." />
              <WorkflowStep number="04" icon={<LockKeyhole size={20} />} title="Move forward" text="Use agreed processes outside this frontend-only preview." />
            </div>
            <div className="workflow-notice"><LockKeyhole size={16} /><span>No payments, escrow, contracts, trade execution or live verification take place in this preview.</span></div>
          </div>
        </section>

        <section id="how-it-works" className="how-section section-anchor" aria-labelledby="how-title">
          <div className="container-shell how-grid">
            <div><p className="eyebrow">How Filify works</p><h2 id="how-title">From first search<br />to a <em>real conversation.</em></h2></div>
            <div className="how-copy"><p>Filify brings regional agricultural discovery into one structured experience—so buyers can learn, compare and connect with greater confidence.</p><a className="text-link" href="#marketplace">Return to the marketplace <ArrowDownRight size={17} /></a></div>
          </div>
          <div className="container-shell how-notice"><Leaf size={17} /><span>Product photographs are original illustrative imagery. All listings and supplier profiles are fictional demonstration content.</span></div>
        </section>
      </main>
      <SiteFooter />
      <EnquiryDialog
        listing={enquiryListing}
        open={enquiryListing !== null}
        onOpenChange={(open) => { if (!open) setEnquiryListing(null); }}
      />
    </>
  );
}

function FilterSelect({
  id,
  label,
  value,
  options,
  allLabel,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: string[];
  allLabel: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="filter-select">
      <label htmlFor={id}>{label}</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{allLabel}</SelectItem>
          {options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}

function RegionHeading({ title, note }: { title: string; note: string }) {
  return <div className="region-heading"><span className={title === "Africa" ? "region-mark region-mark--africa" : "region-mark region-mark--caribbean"}><Leaf size={14} /></span><span><strong>{title}</strong><small>{note}</small></span></div>;
}

function RegionGroup({ title, note, listings: groupListings, onEnquire }: { title: string; note: string; listings: Listing[]; onEnquire: (listing: Listing) => void }) {
  if (groupListings.length === 0) return null;
  return (
    <section className="mobile-region-group" aria-label={`${title} listings`}>
      <RegionHeading title={title} note={note} />
      <div className="mobile-listing-grid">
        {groupListings.map((listing) => <ListingCard key={listing.id} listing={listing} onEnquire={onEnquire} />)}
      </div>
    </section>
  );
}

function ListingCard({ listing, onEnquire }: { listing: Listing; onEnquire: (listing: Listing) => void }) {
  const regionClass = listing.region === "Africa" ? "listing-card--africa" : "listing-card--caribbean";
  return (
    <article className={`listing-card ${regionClass}`}>
      <div className="listing-card-photo">
        <img src={listing.image} alt={`Illustrative ${listing.commodity.toLowerCase()} product photograph`} loading="lazy" width={800} height={800} decoding="async" />
        <span className="illustrative-stamp">Illustrative profile</span>
      </div>
      <div className="listing-card-body">
        <div className="listing-card-topline"><span>{listing.category}</span><span className="listing-id">DEMO · {listing.id.toUpperCase()}</span></div>
        <h3>{listing.commodity}</h3>
        <div className="supplier-line"><span className="supplier-flag" aria-hidden="true">{listing.flag}</span><span><strong>{listing.supplierName}</strong><small>{listing.supplierType}</small></span></div>
        <p className="supplier-location">{listing.country} <span>·</span> {listing.city}</p>
        <div className="verification-label"><ShieldAlert size={14} /> Verification not performed</div>
        <dl className="listing-details-mini">
          <div><dt>Grade</dt><dd>Not supplied</dd></div>
          <div><dt>Specifications</dt><dd>Not supplied</dd></div>
          <div><dt>FOB / MOQ</dt><dd>Not supplied</dd></div>
        </dl>
        <div className="listing-card-actions">
          <Link className="card-details-link" to="/marketplace/$listingId" params={{ listingId: listing.id }}>
            View details <ArrowUpRight size={15} />
          </Link>
          <button className="card-enquire-button" onClick={() => onEnquire(listing)}>Enquire</button>
        </div>
      </div>
    </article>
  );
}

function WorkflowStep({ number, icon, title, text }: { number: string; icon: React.ReactNode; title: string; text: string }) {
  return (
    <article className="workflow-step">
      <div className="workflow-step-head"><span>{number}</span><span className="workflow-icon">{icon}</span></div>
      <h3>{title}</h3><p>{text}</p>
    </article>
  );
}

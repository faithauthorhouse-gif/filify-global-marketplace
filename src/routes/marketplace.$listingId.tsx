import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, MapPin, ShieldAlert, Sparkles } from "lucide-react";

import { EnquiryDialog } from "@/components/EnquiryDialog";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getListingById } from "@/lib/marketplace";

export const Route = createFileRoute("/marketplace/$listingId")({
  head: ({ params }) => {
    const listing = getListingById(params.listingId);
    const title = listing ? `${listing.commodity} — Illustrative listing | Filify` : "Marketplace listing | Filify";
    const description = listing
      ? `Illustrative ${listing.category.toLowerCase()} profile from ${listing.country}. No live supplier, price, specification or verification information is represented.`
      : "Explore illustrative agricultural supplier profiles with Filify.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ListingDetail,
});

function ListingDetail() {
  const { listingId } = Route.useParams();
  const listing = getListingById(listingId);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!listing) {
    return (
      <>
        <SiteHeader mobileMenuOpen={mobileMenuOpen} onMobileMenuChange={setMobileMenuOpen} />
        <main className="detail-not-found container-shell">
          <p className="eyebrow">Marketplace</p><h1>This sample listing is unavailable.</h1>
          <Link className="button-primary" to="/" hash="marketplace"><ArrowLeft size={16} /> Back to marketplace</Link>
        </main>
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteHeader mobileMenuOpen={mobileMenuOpen} onMobileMenuChange={setMobileMenuOpen} />
      <main className="detail-page">
        <div className="container-shell">
          <div className="detail-breadcrumb"><Link to="/" hash="marketplace"><ArrowLeft size={15} /> Marketplace</Link><span>/</span><span>Illustrative profile</span></div>
          <div className="detail-grid">
            <div className="detail-main-column">
              <div className={`detail-image-wrap ${listing.region === "Africa" ? "detail-image-wrap--africa" : "detail-image-wrap--caribbean"}`}>
                <img src={listing.image} alt={`Illustrative ${listing.commodity.toLowerCase()} product photograph`} fetchPriority="high" width={800} height={800} decoding="async" />
                <span className="detail-image-stamp"><Sparkles size={14} /> Illustrative product image</span>
              </div>
              <section className="detail-spec-section" aria-labelledby="spec-title">
                <div className="detail-section-heading"><div><p className="eyebrow">Listing information</p><h2 id="spec-title">Specifications</h2></div><span className="not-supplied-note">No live details provided</span></div>
                <div className="detail-spec-grid">
                  <DetailField label="Commodity" value={`${listing.category} · ${listing.commodity}`} />
                  <DetailField label="Grade" value={listing.grade} />
                  <DetailField label="Specifications" value={listing.specifications} />
                  <DetailField label="FOB price" value={listing.fobPrice} />
                  <DetailField label="Minimum order quantity" value={listing.moq} />
                  <DetailField label="Supplier type" value={listing.supplierType} />
                </div>
              </section>
            </div>
            <aside className="detail-sidebar">
              <span className="detail-demo-tag">Illustrative profile · {listing.id.toUpperCase()}</span>
              <p className="detail-category">{listing.category}</p>
              <h1>{listing.commodity}</h1>
              <p className="detail-supplier-name">{listing.supplierName}</p>
              <div className="detail-location"><span className="detail-flag" aria-hidden="true">{listing.flag}</span><span><strong>{listing.country}</strong><small><MapPin size={13} /> {listing.city}</small></span></div>
              <div className="detail-verification"><ShieldAlert size={18} /><span><strong>Verification not performed</strong><small>This demonstration profile has no real verification record.</small></span></div>
              <div className="detail-price-panel"><div><span>FOB price</span><strong>Not supplied</strong></div><div><span>Minimum order</span><strong>Not supplied</strong></div></div>
              <button className="button-primary detail-enquire" onClick={() => setEnquiryOpen(true)}>Enquire about this listing <ArrowUpRight size={16} /></button>
              <p className="detail-privacy-note">The enquiry form is a local demo. It does not send, save or share your information.</p>
              <p className="detail-listing-disclaimer">No real supplier, price, stock, grade, location or credential is represented.</p>
            </aside>
          </div>
          <div className="detail-back-row"><Link className="text-link" to="/" hash="marketplace"><ArrowLeft size={16} /> Explore all illustrative profiles</Link></div>
        </div>
      </main>
      <SiteFooter />
      <EnquiryDialog listing={listing} open={enquiryOpen} onOpenChange={setEnquiryOpen} />
    </>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return <div className="detail-field"><span>{label}</span><strong>{value}</strong></div>;
}
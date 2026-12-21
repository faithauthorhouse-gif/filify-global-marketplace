import { Link } from "@tanstack/react-router";
import { Menu, Sprout, X } from "lucide-react";

export function SiteHeader({
  mobileMenuOpen,
  onMobileMenuChange,
}: {
  mobileMenuOpen: boolean;
  onMobileMenuChange: (open: boolean) => void;
}) {
  const closeMenu = () => onMobileMenuChange(false);

  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Link className="brand-lockup" to="/" aria-label="Filify home" onClick={closeMenu}>
          <span className="brand-symbol"><Sprout size={19} strokeWidth={2.2} /></span>
          <span className="brand-word">filify<span>.</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link to="/" hash="marketplace">Marketplace</Link>
          <Link to="/" hash="verify">Filify Verify</Link>
          <Link to="/" hash="ai-browser">AI Browser</Link>
          <Link to="/" hash="how-it-works">How it works</Link>
        </nav>
        <Link className="header-cta" to="/" hash="marketplace">Explore marketplace <span>↗</span></Link>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => onMobileMenuChange(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {mobileMenuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link to="/" hash="marketplace" onClick={closeMenu}>Marketplace</Link>
          <Link to="/" hash="verify" onClick={closeMenu}>Filify Verify</Link>
          <Link to="/" hash="ai-browser" onClick={closeMenu}>AI Browser</Link>
          <Link to="/" hash="how-it-works" onClick={closeMenu}>How it works</Link>
          <Link className="mobile-nav-cta" to="/" hash="marketplace" onClick={closeMenu}>Explore marketplace</Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell footer-top">
        <div className="footer-brand-block">
          <Link className="brand-lockup brand-lockup--footer" to="/">
            <span className="brand-symbol"><Sprout size={18} strokeWidth={2.2} /></span>
            <span className="brand-word">filify<span>.</span></span>
          </Link>
          <p>Global agricultural trade.<br />Made simpler.</p>
        </div>
        <div className="footer-links">
          <div><span>Discover</span><Link to="/" hash="marketplace">Marketplace</Link><Link to="/" hash="how-it-works">How it works</Link></div>
          <div><span>Platform</span><Link to="/" hash="verify">Filify Verify</Link><Link to="/" hash="ai-browser">AI Browser</Link><Link to="/" hash="sheila">Sheila AI</Link></div>
          <div><span>Trade</span><Link to="/" hash="secure-trade">Secure trade workflow</Link><Link to="/" hash="marketplace">Browse regions</Link></div>
        </div>
      </div>
      <div className="container-shell footer-bottom">
        <span>© {new Date().getFullYear()} Filify. An agricultural trade platform concept.</span>
        <span className="footer-demo-note"><span /> Illustrative preview · no live trade data</span>
      </div>
    </footer>
  );
}
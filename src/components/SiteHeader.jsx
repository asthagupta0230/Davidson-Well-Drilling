import { useEffect, useState } from "react";
import { contact, pageLinks } from "../siteData.js";
import { Arrow, BrandMark, PhoneIcon } from "./ui.jsx";

const navItems = [
  { label: "Services", href: pageLinks.services },
  { label: "Our Work", href: pageLinks.ourWork },
  { label: "About", href: pageLinks.about },
  { label: "FAQs", href: pageLinks.faqs },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => event.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
      <header className="site-header" id="top">
        <div className="page-container header-inner">
          <a className="brand" href="/" aria-label="Davidson Well Drilling home">
            <BrandMark />
            <span className="brand-name"><strong>DAVIDSON</strong><span>WELL DRILLING</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => <a key={item.label} href={item.href} aria-current={window.location.pathname.replace(/\/+$/, "") === item.href ? "page" : undefined}>{item.label}</a>)}
          </nav>
          <a className="header-call" href={contact.phoneHref}>
            <span className="header-call-icon"><PhoneIcon /></span>
            <span>Talk to our team</span>
            <Arrow diagonal />
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((value) => !value)}>
            <span /><span />
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<Arrow /></a>)}
            <a className="mobile-nav-call" href={contact.phoneHref}><PhoneIcon /> Call {contact.phone}</a>
          </nav>
        )}
      </header>
  );
}

import { contact } from "../siteData.js";
import ContactSection from "../components/ContactSection.jsx";
import ProductsSection from "../components/ProductsSection.jsx";
import { Breadcrumbs } from "../components/ui.jsx";

export default function ProductsPage() {
  return (
    <>
      <section className="inner-page-hero" aria-labelledby="products-page-title">
        <Breadcrumbs current="Products" />
        <div className="page-container inner-page-hero-layout">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> PUMPS & SYSTEM COMPONENTS</p>
            <h1 id="products-page-title">The equipment that keeps <em>water moving.</em></h1>
            <p className="inner-page-lead">Explore submersible pumps, pressure tanks, switches, and controls for residential and commercial water systems.</p>
            <a className="button button-primary" href={contact.phoneHref}>Ask about equipment <span className="button-arrow">↗</span></a>
          </div>
          <div className="page-hero-note" data-reveal>
            <span className="page-hero-note-mark" aria-hidden="true">DWD</span>
            <p>Need help identifying a part? Call with the pump or system details you have.</p>
            <a className="text-link" href={contact.phoneHref}>Call {contact.phone} <span className="arrow-glyph">↗</span></a>
          </div>
        </div>
      </section>
      <ProductsSection showPageLink={false} />
      <ContactSection />
    </>
  );
}

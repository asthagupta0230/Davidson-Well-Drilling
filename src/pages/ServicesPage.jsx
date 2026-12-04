import { contact } from "../siteData.js";
import { Breadcrumbs } from "../components/ui.jsx";
import ContactSection from "../components/ContactSection.jsx";
import ProcessSection from "../components/ProcessSection.jsx";
import ServicesSection from "../components/ServicesSection.jsx";

export default function ServicesPage() {
  return (
    <>
      <section className="inner-page-hero" aria-labelledby="services-page-title">
        <Breadcrumbs current="Services" />
        <div className="page-container inner-page-hero-layout">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> WELL & WATER SERVICES</p>
            <h1 id="services-page-title">The right service for <em>what’s below.</em></h1>
            <p className="inner-page-lead">From drilling a new well to restoring a pump system, Davidson helps homes, farms, and businesses across Northeast Georgia and Western South Carolina.</p>
            <a className="button button-primary" href={contact.phoneHref}>Talk through your project <span className="button-arrow">↗</span></a>
          </div>
          <div className="page-hero-note" data-reveal>
            <span className="page-hero-note-mark" aria-hidden="true">01</span>
            <p>One experienced team for wells, pumps, geothermal loops, and the site work around them.</p>
            <span className="page-hero-note-rule" />
            <span className="page-hero-note-meta">Turnerville, Georgia · Serving the region since 1973</span>
          </div>
        </div>
      </section>
      <ServicesSection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}

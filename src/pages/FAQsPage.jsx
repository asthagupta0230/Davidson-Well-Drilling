import { contact } from "../siteData.js";
import { FAQList } from "../components/FAQSection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import { Breadcrumbs } from "../components/ui.jsx";

export default function FAQsPage() {
  return (
    <>
      <section className="inner-page-hero faq-page-hero" aria-labelledby="faqs-page-title">
        <Breadcrumbs current="FAQs" />
        <div className="page-container inner-page-hero-layout">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> ANSWERS BEFORE YOU CALL</p>
            <h1 id="faqs-page-title">A few things worth <em>knowing.</em></h1>
            <p className="inner-page-lead">Straightforward answers about Davidson’s services, service area, and what to have ready when you get in touch.</p>
          </div>
          <div className="page-hero-note faq-page-note" data-reveal><span className="page-hero-note-mark" aria-hidden="true">?</span><p>Still not sure? You can start with what you’ve noticed. You don’t need to know the technical terms.</p><a className="text-link" href={contact.phoneHref}>Call {contact.phone} <span className="arrow-glyph">↗</span></a></div>
        </div>
      </section>
      <section className="faq-page-section section-pad" aria-label="Frequently asked questions">
        <div className="page-container faq-page-layout">
          <aside className="faq-page-sidebar" data-reveal><p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> COMMON QUESTIONS</p><h2>Start with what you know.</h2><p>Share your location and what has changed at the property. The Davidson team can help you figure out what information is useful next.</p><a className="button button-primary" href={contact.phoneHref}>Call Davidson <span className="button-arrow">↗</span></a></aside>
          <FAQList className="faq-list faq-page-list" />
        </div>
      </section>
      <ContactSection />
    </>
  );
}

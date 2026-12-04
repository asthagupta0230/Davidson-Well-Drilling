import { contact } from "../siteData.js";
import ContactSection from "../components/ContactSection.jsx";
import WorkImageSlider from "../components/WorkImageSlider.jsx";
import { Breadcrumbs } from "../components/ui.jsx";

export default function OurWorkPage() {
  return (
    <>
      <section className="inner-page-hero work-page-hero" aria-labelledby="work-page-title">
        <Breadcrumbs current="Our Work" />
        <div className="page-container inner-page-hero-layout">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> OUR WORK</p>
            <h1 id="work-page-title">Reliable water starts with <em>good groundwork.</em></h1>
            <p className="inner-page-lead">A look at the services Davidson provides for homes, farms, and businesses throughout Northeast Georgia and Western South Carolina.</p>
          </div>
          <div className="page-hero-note" data-reveal><span className="page-hero-note-mark" aria-hidden="true">DWD</span><p>Well drilling, pumps, geothermal loops, and site work from a family-owned team.</p><a className="text-link" href={contact.phoneHref}>Discuss a project <span className="arrow-glyph">↗</span></a></div>
        </div>
      </section>
      <section className="work-gallery-section section-pad" aria-labelledby="work-gallery-title">
        <div className="page-container">
          <div className="section-heading" data-reveal><div><p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> SERVICE GALLERY</p><h2 id="work-gallery-title">Built around the water needs of each property.</h2><p className="section-lead">Browse the kinds of services Davidson offers. The photos are illustrative stock images, not Davidson project photography.</p></div></div>
          <WorkImageSlider />
        </div>
      </section>
      <ContactSection />
    </>
  );
}

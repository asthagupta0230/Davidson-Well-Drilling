import { contact, photos } from "../siteData.js";
import ContactSection from "../components/ContactSection.jsx";
import { Breadcrumbs, PhotoCredit, ResponsiveImage } from "../components/ui.jsx";

const commitments = [
  { number: "01", title: "Family-owned", copy: "An independent local business with roots in Turnerville, Georgia." },
  { number: "02", title: "Water-system experience", copy: "Well drilling, pumps, geothermal loops, and site work are part of the same conversation." },
  { number: "03", title: "Regionally focused", copy: "Serving homeowners, farms, and businesses across Northeast Georgia and Western South Carolina." },
];

export default function AboutPage() {
  return (
    <>
      <section className="inner-page-hero about-page-hero" aria-labelledby="about-page-title">
        <Breadcrumbs current="About" />
        <div className="page-container inner-page-hero-layout">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> ABOUT DAVIDSON</p>
            <h1 id="about-page-title">Local roots. <em>Water that works.</em></h1>
            <p className="inner-page-lead">Davidson Well Drilling is a family-owned business based in Turnerville, Georgia, serving the region since 1973.</p>
            <a className="button button-primary" href={contact.phoneHref}>Meet us on a call <span className="button-arrow">↗</span></a>
          </div>
          <figure className="about-page-photo" data-reveal>
            <ResponsiveImage photo={photos.drilling} sizes="(max-width: 760px) 100vw, 45vw" loading="lazy" />
            <span className="photo-tag photo-tag-light">Illustrative image</span>
            <figcaption><PhotoCredit photo={photos.drilling} /></figcaption>
          </figure>
        </div>
      </section>

      <section className="about-story-section section-pad" aria-labelledby="about-story-title">
        <div className="page-container about-story-layout">
          <div className="about-story-heading" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> ROOTED IN TURNERVILLE</p>
            <h2 id="about-story-title">A steady partner for the things you count on every day.</h2>
          </div>
          <div className="about-story-copy" data-reveal>
            <p>Water is part of everyday life at home, on the farm, and at work. Davidson is family-owned and based at {contact.street}, serving Northeast Georgia and Western South Carolina since 1973.</p>
            <p>Not sure what your property needs? Start with what you’ve noticed. The team can help you figure out what to ask next.</p>
            <a className="text-link" href={contact.mapHref} target="_blank" rel="noreferrer">Find Davidson in Turnerville <span className="arrow-glyph">↗</span></a>
          </div>
        </div>
      </section>

      <section className="commitments-section section-pad" aria-labelledby="commitments-title">
        <div className="page-container">
          <div className="section-heading" data-reveal><div><p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> WHAT GUIDES THE WORK</p><h2 id="commitments-title">Good work starts with a clear conversation.</h2></div></div>
          <div className="commitments-grid">{commitments.map((item) => <article className="commitment-card" data-reveal key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
        </div>
      </section>
      <ContactSection />
    </>
  );
}

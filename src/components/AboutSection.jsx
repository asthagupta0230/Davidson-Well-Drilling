import { pageLinks, photos } from "../siteData.js";
import { Arrow, PhotoCredit, ResponsiveImage } from "./ui.jsx";

export default function AboutSection() {
  return (
    <section className="about-section section-pad" id="about-preview" aria-labelledby="about-title">
      <div className="page-container about-layout">
        <figure className="about-photo" data-reveal>
          <ResponsiveImage photo={photos.water} loading="lazy" sizes="(max-width: 760px) 100vw, 50vw" />
          <span className="photo-tag photo-tag-light">Illustrative image</span>
          <figcaption><PhotoCredit photo={photos.water} /></figcaption>
        </figure>
        <div className="about-copy" data-reveal>
          <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" aria-hidden="true" /> ROOTED IN THE REGION</p>
          <h2 id="about-title">A family business, <em>since 1973.</em></h2>
          <p>Family-owned and based in Turnerville, Davidson helps homes, farms, and businesses across Northeast Georgia and Western South Carolina make sense of the ground beneath them.</p>
          <div className="about-facts"><div><strong>1973</strong><span>Serving the region since</span></div><div><strong>2 states</strong><span>Georgia & South Carolina</span></div></div>
          <a className="button button-light" href={pageLinks.about}>Get to know Davidson <span className="button-arrow"><Arrow diagonal /></span></a>
        </div>
      </div>
    </section>
  );
}

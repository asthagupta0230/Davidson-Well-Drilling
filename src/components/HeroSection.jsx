import { contact, photos } from "../siteData.js";
import WaterShader from "../WaterShader.jsx";
import { Arrow, ResponsiveImage } from "./ui.jsx";

export default function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="page-container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow" data-hero><span className="eyebrow-rule" aria-hidden="true" /> TURNERVILLE, GEORGIA · SINCE 1973</p>
          <h1 id="hero-title" data-hero>Good water starts with people who <em>know the ground.</em></h1>
          <p className="hero-description" data-hero>For decades, Davidson has drilled wells and cared for the water systems homes, farms, and local businesses depend on.</p>
          <div className="hero-actions" data-hero>
            <a className="button button-primary" href={contact.phoneHref}>Talk to Davidson <span className="button-arrow"><Arrow diagonal /></span></a>
            <a className="text-link" href="#services">Explore our services <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-proof hero-service-proof" data-hero>
            <span><strong>Water wells</strong><small>Residential · Commercial</small></span>
            <span><strong>Pumps</strong><small>Sales · Service</small></span>
            <span><strong>Geothermal</strong><small>Vertical loops</small></span>
          </div>
        </div>
        <figure className="hero-art hero-photo-art">
          <ResponsiveImage className="hero-art-image" photo={photos.drilling} sizes="(max-width: 760px) 100vw, 52vw" loading="eager" fetchPriority="high" />
          <div className="hero-photo-shade" aria-hidden="true" />
          <WaterShader className="hero-shader" />
          <div className="hero-art-topline"><span className="live-dot" aria-hidden="true" /> WELL DRILLING · REPRESENTATIVE PHOTO</div>
          <figcaption className="hero-photo-caption"><span>LOCAL KNOW-HOW, BUILT OVER TIME</span><strong>Serving the region since 1973</strong></figcaption>
          <span className="hero-photo-credit">Photo by <a href={photos.drilling.creditUrl} target="_blank" rel="noreferrer">{photos.drilling.credit} / Unsplash</a></span>
        </figure>
      </div>
    </section>
  );
}

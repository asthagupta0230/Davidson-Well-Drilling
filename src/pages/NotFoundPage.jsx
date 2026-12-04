import { pageLinks } from "../siteData.js";

export default function NotFoundPage() {
  return (
    <section className="not-found-section section-pad" aria-labelledby="not-found-title">
      <div className="page-container not-found-content">
        <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> 404 · PAGE NOT FOUND</p>
        <h1 id="not-found-title">This page ran <em>dry.</em></h1>
        <p>The address may have changed. Head back home or browse Davidson’s services.</p>
        <div className="not-found-actions">
          <a className="button button-primary" href="/">Go to homepage <span className="button-arrow">↗</span></a>
          <a className="text-link" href={pageLinks.services}>Explore services <span className="arrow-glyph">→</span></a>
        </div>
      </div>
    </section>
  );
}

import { processSteps } from "../siteData.js";

export default function ProcessSection() {
  return (
    <section className="process-section section-pad" id="our-approach" aria-labelledby="process-title">
      <div className="page-container process-layout">
        <div className="process-intro" data-reveal>
          <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> WORKING TOGETHER</p>
          <h2 id="process-title">A good project starts with a <em>good conversation.</em></h2>
          <p>Tell Davidson what you need, where the property is, and what you already know. The team can help you figure out what to ask next.</p>
          <div className="helpful-note"><span className="helpful-note-title">Helpful to have</span><ul><li>The property location or ZIP code</li><li>What you are seeing, hearing, or planning</li><li>Any well, pump, or service records</li></ul></div>
        </div>
        <ol className="process-list">{processSteps.map((step) => <li key={step.number} data-reveal><span className="process-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div><span className="process-line" aria-hidden="true" /></li>)}</ol>
      </div>
    </section>
  );
}

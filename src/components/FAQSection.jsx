import { faqs, pageLinks } from "../siteData.js";
import { Arrow } from "./ui.jsx";

export function FAQList({ className = "faq-list" }) {
  return <div className={className} data-reveal>{faqs.map((faq, index) => <details className="faq-item" key={faq.question} open={index === 0}><summary><span>{faq.question}</span><span className="faq-toggle" aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>;
}

export default function FAQSection() {
  return (
    <section className="faq-section section-pad" id="faqs-preview" aria-labelledby="faq-title">
      <div className="page-container faq-layout">
        <div className="faq-intro" data-reveal>
          <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> GOOD TO KNOW</p>
          <h2 id="faq-title">A few common questions.</h2>
          <p>Not sure what your system needs? Call and describe what has changed. You can start without knowing the technical terms.</p>
          <a className="text-link" href={pageLinks.faqs}>More answers <Arrow /></a>
        </div>
        <FAQList />
      </div>
    </section>
  );
}

import { contact } from "../siteData.js";
import { Arrow, PhoneIcon } from "./ui.jsx";

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="page-container contact-layout">
        <div data-reveal>
          <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" aria-hidden="true" /> START WITH A CALL</p>
          <h2 id="contact-title">Let’s talk about your water needs.</h2>
          <p>Tell us what is happening at your property. We’ll help you start with the right questions.</p>
        </div>
        <div className="contact-actions" data-reveal>
          <a className="button button-light" href={contact.phoneHref}><PhoneIcon /> Call {contact.phone} <span className="button-arrow"><Arrow diagonal /></span></a>
          <a className="contact-email" href={contact.emailHref}>{contact.email} <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

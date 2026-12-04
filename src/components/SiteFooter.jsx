import { contact, pageLinks } from "../siteData.js";
import { Arrow, BrandMark } from "./ui.jsx";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-main">
        <div className="footer-brand-block">
          <a className="brand brand-footer" href="/" aria-label="Davidson Well Drilling home"><BrandMark /><span className="brand-name"><strong>DAVIDSON</strong><span>WELL DRILLING</span></span></a>
          <p>Family-owned well and water services, rooted in Turnerville since 1973.</p>
        </div>
        <div className="footer-column"><h3>Explore</h3><a href={pageLinks.services}>Services</a><a href={pageLinks.ourWork}>Our Work</a><a href={pageLinks.products}>Products</a><a href={pageLinks.about}>About</a><a href={pageLinks.faqs}>FAQs</a></div>
        <div className="footer-column"><h3>Contact</h3><a href={contact.phoneHref}>{contact.phone}</a><a href={contact.emailHref}>{contact.email}</a><a href={contact.mapHref} target="_blank" rel="noreferrer">{contact.street}<br />{contact.city}</a></div>
        <div className="footer-column footer-area"><h3>Service area</h3><p>{contact.serviceArea}</p><a href={contact.mapHref} target="_blank" rel="noreferrer">Turnerville, Georgia <Arrow diagonal /></a></div>
      </div>
      <div className="page-container footer-bottom"><span>© {new Date().getFullYear()} Davidson Well Drilling, Inc.</span><span>Illustrative photography via Unsplash. <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a>.</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}

import { contact, services } from "../siteData.js";
import { Arrow, PhotoCredit, ResponsiveImage, SectionHeading } from "./ui.jsx";

export function ServiceCard({ service }) {
  return (
    <article className={`service-card ${service.image ? "service-card-photo" : "service-card-text"}`} data-reveal>
      {service.image ? <>
        <div className="service-photo-wrap">
          <ResponsiveImage photo={service.image} loading="lazy" sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 34vw" />
          <span className="photo-tag">Illustrative image</span>
          <span className="service-number service-number-over">{service.number}</span>
        </div>
        <div className="service-card-body">
          <div><h3>{service.title}</h3><p>{service.description}</p></div>
          <a className="round-link" href={contact.phoneHref} aria-label={`Call Davidson about ${service.title}`}><Arrow diagonal /></a>
        </div>
        <div className="service-credit"><PhotoCredit photo={service.image} /></div>
      </> : <div className="service-card-body service-card-body-simple">
        <div className="service-number">{service.number}</div>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <a className="service-text-link" href={contact.phoneHref}>Ask about this service <Arrow /></a>
      </div>}
    </article>
  );
}

export default function ServicesSection() {
  return (
    <section className="service-section section-pad" id="services" aria-labelledby="services-title">
      <div className="page-container">
        <SectionHeading id="services-title" eyebrow="What we do" title="Grounded service for the work water requires." copy="From a new well to the equipment around it, Davidson works across the full water system." action={<a className="text-link" href={contact.phoneHref}>Talk through your project <Arrow /></a>} />
        <div className="service-grid" aria-labelledby="services-title">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</div>
      </div>
    </section>
  );
}

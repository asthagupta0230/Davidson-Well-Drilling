import { contact, pageLinks, products } from "../siteData.js";
import { Arrow, PhotoCredit, ResponsiveImage, SectionHeading } from "./ui.jsx";

function ProductCard({ product, index }) {
  return (
    <article className="product-card" data-reveal>
      <div className="product-image-wrap">
        <ResponsiveImage photo={product.image} loading="lazy" sizes="(max-width: 760px) 100vw, 33vw" />
        <span className="photo-tag photo-tag-light">Illustrative image</span>
        <span className="product-index">0{index + 1}</span>
      </div>
      <div className="product-card-copy"><h3>{product.title}</h3><p>{product.description}</p><PhotoCredit photo={product.image} /></div>
    </article>
  );
}

export default function ProductsSection({ showPageLink = true }) {
  return (
    <section className="products-section section-pad" id="products-preview" aria-labelledby="products-title">
      <div className="page-container">
        <SectionHeading id="products-title" eyebrow="Equipment & products" title="The right parts keep water moving." copy="Explore pump equipment and the components around your system. Models and availability are confirmed with the team." action={showPageLink ? <a className="text-link" href={pageLinks.products}>View products <Arrow /></a> : undefined} />
        <div className="product-grid">{products.map((product, index) => <ProductCard key={product.title} product={product} index={index} />)}</div>
        <div className="product-footer" data-reveal><span>Need help identifying a part or pump?</span><a href={contact.phoneHref}>Call {contact.phone} <Arrow diagonal /></a></div>
      </div>
    </section>
  );
}

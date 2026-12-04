import { forwardRef } from "react";

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 42 42" fill="none">
        <path d="M21 3.5C15.6 11 8.8 17.4 8.8 25.1a12.2 12.2 0 0 0 24.4 0C33.2 17.4 26.4 11 21 3.5Z" fill="currentColor" />
        <path d="M13.3 25.5c3.2-2.4 6.4-2.4 9.6 0s6.4 2.4 9.6 0M14.2 30c2.6-1.9 5.2-1.9 7.8 0s5.2 1.9 7.8 0" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow-glyph">{diagonal ? "↗" : "→"}</span>;
}

export function PhoneIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.1 3.7 9.5 7.5 8.1 9.3c1.1 2.1 2.7 3.7 4.8 4.8l1.8-1.4 3.8 2.4-.7 3.2c-.2.8-1 1.3-1.8 1.2C9 18.6 5.4 15 4.5 8c-.1-.8.4-1.6 1.2-1.8l1.4-2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function PinIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 10.2c0 5.1-7 11-7 11s-7-5.9-7-11a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.5"/><circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.5"/></svg>;
}

export function PhotoCredit({ photo }) {
  return <span className="photo-credit">Photo by <a href={photo.creditUrl} target="_blank" rel="noreferrer">{photo.credit} / Unsplash</a></span>;
}

export const ResponsiveImage = forwardRef(function ResponsiveImage({ photo, alt = photo?.alt ?? "", sizes = "(max-width: 760px) calc(100vw - 2rem), 50vw", ...props }, ref) {
  const srcSet = photo?.src?.startsWith("https://images.unsplash.com/")
    ? [480, 800, 1200, 1600].map((width) => {
      const imageUrl = new URL(photo.src);
      imageUrl.searchParams.set("w", String(width));
      return `${imageUrl.href} ${width}w`;
    }).join(", ")
    : undefined;

  return <img ref={ref} src={photo.src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} alt={alt} decoding="async" {...props} />;
});

export function Breadcrumbs({ current }) {
  return (
    <nav className="breadcrumbs page-container" aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Home</a></li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

export function SectionHeading({ id, eyebrow, title, copy, light = false, action }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`} data-reveal>
      <div>
        <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" />{eyebrow}</p>
        <h2 id={id}>{title}</h2>
        {copy && <p className="section-lead">{copy}</p>}
      </div>
      {action && <div className="section-heading-action">{action}</div>}
    </div>
  );
}

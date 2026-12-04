import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { photos } from "../siteData.js";
import { PhotoCredit, ResponsiveImage } from "./ui.jsx";

const slides = [
  { category: "Well drilling", title: "A dependable source starts below the surface.", copy: "New residential wells planned around your property and water needs.", photo: photos.drilling },
  { category: "Agricultural & commercial", title: "Water systems built for the way you work.", copy: "Well and water-system services for farms, businesses, and larger properties.", photo: photos.irrigation },
  { category: "Pumps & service", title: "The equipment that keeps water moving.", copy: "Pump sales, service, and components for the system around your well.", photo: photos.pipes },
  { category: "Water systems", title: "Support for the systems you rely on.", copy: "Talk with Davidson about water output, pressure, or a system that needs attention.", photo: photos.water },
];

export default function WorkImageSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageRef = useRef(null);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (!imageRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(imageRef.current, { opacity: 0.9 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
  }, [activeIndex]);

  const show = (direction) => setActiveIndex((current) => (current + direction + slides.length) % slides.length);

  return (
    <div className="work-slider" role="region" aria-roledescription="carousel" aria-label="Illustrative service gallery" onKeyDown={(event) => { if (event.key === "ArrowLeft") show(-1); if (event.key === "ArrowRight") show(1); }} tabIndex={0}>
      <figure className="work-slide-image" aria-roledescription="slide" aria-label={`${activeIndex + 1} of ${slides.length}: ${activeSlide.category}`}>
        <ResponsiveImage key={activeSlide.photo.src} ref={imageRef} photo={activeSlide.photo} sizes="(max-width: 760px) 100vw, 58vw" loading="lazy" />
        <span className="photo-tag photo-tag-light">Representative imagery</span>
        <span className="work-slide-index">0{activeIndex + 1}<i> / 0{slides.length}</i></span>
        <figcaption><PhotoCredit photo={activeSlide.photo} /></figcaption>
      </figure>
      <div className="work-slide-copy" aria-live="polite">
        <p className="eyebrow"><span className="eyebrow-rule" aria-hidden="true" /> {activeSlide.category}</p>
        <h3>{activeSlide.title}</h3>
        <p>{activeSlide.copy}</p>
        <div className="work-slider-controls">
          <div className="work-slider-dots" aria-label="Choose a gallery image">
            {slides.map((slide, index) => <button key={slide.category} type="button" aria-label={`Show ${slide.category}`} aria-current={index === activeIndex ? "true" : undefined} onClick={() => setActiveIndex(index)} />)}
          </div>
          <div className="work-slider-arrows">
            <button type="button" aria-label="Previous image" onClick={() => show(-1)}>←</button>
            <button type="button" aria-label="Next image" onClick={() => show(1)}>→</button>
          </div>
        </div>
      </div>
    </div>
  );
}

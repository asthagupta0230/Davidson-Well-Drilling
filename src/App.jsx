import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import FAQsPage from "./pages/FAQsPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import OurWorkPage from "./pages/OurWorkPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

gsap.registerPlugin(ScrollTrigger);

const routes = {
  "/": { component: HomePage, title: "Davidson Well Drilling | Water Wells, Pumps & Geothermal", description: "Family-owned well drilling, pump sales and service, geothermal vertical loops, and site work in Northeast Georgia and Western South Carolina." },
  "/services": { component: ServicesPage, title: "Well & Water Services | Davidson Well Drilling", description: "Explore residential and commercial well drilling, pumps, geothermal loops, hydro-fracturing, and site work." },
  "/our-work": { component: OurWorkPage, title: "Our Work | Davidson Well Drilling", description: "Explore Davidson Well Drilling services for homes, farms, and businesses in Northeast Georgia and Western South Carolina." },
  "/products": { component: ProductsPage, title: "Pumps & Well System Products | Davidson Well Drilling", description: "Explore submersible pumps, pressure tanks, switches, and controls for residential and commercial water systems." },
  "/about": { component: AboutPage, title: "About Davidson Well Drilling | Turnerville, Georgia", description: "Meet Davidson Well Drilling, a family-owned business serving Northeast Georgia and Western South Carolina since 1973." },
  "/faqs": { component: FAQsPage, title: "FAQs | Davidson Well Drilling", description: "Answers to common questions about well services, water systems, service areas, and getting an estimate from Davidson Well Drilling." },
};
const notFoundPage = { component: NotFoundPage, title: "Page Not Found | Davidson Well Drilling", description: "This page could not be found.", noindex: true };

export default function App() {
  const pageRef = useRef(null);
  const path = window.location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const page = routes[path] || notFoundPage;
  const Page = page.component;

  useEffect(() => {
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);

    const setMeta = (selector, attribute, value) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, selector.includes("property=") ? selector.match(/property="([^"]+)"/)[1] : selector.match(/name="([^"]+)"/)[1]);
        document.head.appendChild(element);
      }
      element.setAttribute("content", value);
    };
    const canonicalUrl = `${window.location.origin}${path}`;
    setMeta('meta[property="og:title"]', "property", page.title);
    setMeta('meta[property="og:description"]', "property", page.description);
    setMeta('meta[property="og:type"]', "property", "website");
    setMeta('meta[property="og:url"]', "property", canonicalUrl);
    setMeta('meta[name="twitter:card"]', "name", "summary_large_image");
    setMeta('meta[name="robots"]', "name", page.noindex ? "noindex,follow" : "index,follow");
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro.fromTo("[data-hero]", { opacity: 0.92 }, { opacity: 1, duration: 0.45, stagger: 0.06 })
          .fromTo(".hero-art", { scale: 0.995 }, { scale: 1, duration: 0.7 }, "-=0.3");

        gsap.utils.toArray("[data-reveal]").forEach((element) => {
          gsap.fromTo(element, { opacity: 0.93 }, {
            opacity: 1, duration: 0.48, ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });

        if (document.querySelector(".hero-art-image")) {
          gsap.to(".hero-art-image", { yPercent: 4, ease: "none", scrollTrigger: { trigger: ".hero-art", start: "top top", end: "bottom top", scrub: 0.7 } });
        }
      }, pageRef);
      return () => context.revert();
    });
    return () => media.revert();
  }, [page]);

  return (
    <div ref={pageRef} className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content"><Page /></main>
      <SiteFooter />
    </div>
  );
}

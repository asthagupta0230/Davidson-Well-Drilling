import AboutSection from "../components/AboutSection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import FAQSection from "../components/FAQSection.jsx";
import HeroSection from "../components/HeroSection.jsx";
import ProcessSection from "../components/ProcessSection.jsx";
import ProductsSection from "../components/ProductsSection.jsx";
import ServicesSection from "../components/ServicesSection.jsx";
import OurWorkPreview from "../components/OurWorkPreview.jsx";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <OurWorkPreview />
      <AboutSection />
      <ProductsSection />
      <ProcessSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}

import { pageLinks } from "../siteData.js";
import { Arrow, SectionHeading } from "./ui.jsx";
import WorkImageSlider from "./WorkImageSlider.jsx";

export default function OurWorkPreview() {
  return (
    <section className="work-preview-section section-pad" aria-labelledby="work-preview-title">
      <div className="page-container">
        <SectionHeading id="work-preview-title" eyebrow="Our work" title="The work below the surface matters." copy="Explore the well, pump, and water-system services Davidson provides across the region." action={<a className="text-link" href={pageLinks.ourWork}>View Our Work <Arrow /></a>} />
        <WorkImageSlider />
      </div>
    </section>
  );
}

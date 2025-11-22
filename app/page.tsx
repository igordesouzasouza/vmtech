import SectionOne from "@/components/sections/section-one";
import SectionTwo from "@/components/sections/section-two";
import SectionCTA from "@/components/sections/section-cta";
import SectionTestimonials from "@/components/sections/section-testimonials";
import SectionContact from "@/components/sections/section-contact";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <SectionOne />
      <SectionTwo />
      <SectionCTA />
      <SectionTestimonials />
      <SectionContact />
    </main>
  );
}

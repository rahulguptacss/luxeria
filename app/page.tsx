import { ReactNode } from "react";
import { pages, sections, common } from "../components/types";
import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import Testimonials from "../components/sections/Testimonials";
import Faq from "../components/sections/Faq";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";
import BackToTop from "../components/ui/BackToTop";

const sectionMap: Record<string, ReactNode> = {
  Hero: <Hero data={sections.hero} />,
  About: <About data={sections.about} />,
  Services: <Services data={sections.services} />,
  WhyChooseUs: <WhyChooseUs data={sections.why_choose_us} />,
  Testimonials: <Testimonials data={sections.testimonials} />,
  Faq: <Faq data={sections.faq} />,
  Contact: <Contact data={sections.contact} />,
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#311a0c]">
      <Header data={common.Header} />

      <main className="flex-1">
        {pages.home.components.map((item) => {
          const componentNode = sectionMap[item.component];
          if (!componentNode) return null;
          return <div key={item.id}>{componentNode}</div>;
        })}
      </main>

      <Footer data={common.Footer} menuLinks={common.Header.links} />
      <BackToTop data={common.BackToTop} />
    </div>
  );
}

import HeroSection from "../components/about/HeroSection";
import AboutIntro from "../components/about/AboutIntro";
import DeveloperHighlights from "../components/about/DeveloperHighlights";
import ExpertiseSection from "../components/about/ExpertiseSection";
import FeaturedProjects from "../components/about/FeaturedProjects";
import TechnologyStack from "../components/about/TechnologyStack";
import CurrentlyExploring from "../components/about/CurrentlyExploring";
import ContactCTA from "../components/about/ContactCTA";
import ScrollReveal from "../components/common/ScrollReveal";

export default function About() {
  return (
    <div className="about-page">

      <HeroSection />

      <ScrollReveal>
        <AboutIntro />
      </ScrollReveal>

      <ScrollReveal>
        <DeveloperHighlights />
      </ScrollReveal>

      <ScrollReveal>
        <ExpertiseSection />
      </ScrollReveal>

      <ScrollReveal>
        <FeaturedProjects />
      </ScrollReveal>

      <ScrollReveal>
        <TechnologyStack />
      </ScrollReveal>

      <ScrollReveal>
        <CurrentlyExploring />
      </ScrollReveal>

      <ScrollReveal>
        <ContactCTA />
      </ScrollReveal>

    </div>
  );
}

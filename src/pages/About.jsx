import HeroSection from "../components/about/HeroSection";
import AboutIntro from "../components/about/AboutIntro";
import DeveloperHighlights from "../components/about/DeveloperHighlights";
import ExpertiseSection from "../components/about/ExpertiseSection";
import FeaturedProjects from "../components/about/FeaturedProjects";
import TechnologyStack from "../components/about/TechnologyStack";
import CurrentlyExploring from "../components/about/CurrentlyExploring";
import ContactCTA from "../components/about/ContactCTA";

export default function About() {
  return (
    <div className="about-page">

      <HeroSection />

      <AboutIntro />

      <DeveloperHighlights />

      <ExpertiseSection />

      <FeaturedProjects />

      <TechnologyStack />

      <CurrentlyExploring />

      <ContactCTA />

    </div>
  );
}

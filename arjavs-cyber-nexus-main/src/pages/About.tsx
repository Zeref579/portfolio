import { Navigation } from "@/components/Navigation";
import { AboutSection } from "@/components/sections/AboutSection";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <AboutSection />
      </main>
    </div>
  );
};

export default About;
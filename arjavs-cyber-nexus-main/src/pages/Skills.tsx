import { Navigation } from "@/components/Navigation";
import { SkillsSection } from "@/components/sections/SkillsSection";

const Skills = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <SkillsSection />
      </main>
    </div>
  );
};

export default Skills;
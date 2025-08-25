import { Navigation } from "@/components/Navigation";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

const Projects = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <ProjectsSection />
      </main>
    </div>
  );
};

export default Projects;
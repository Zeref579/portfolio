import { Navigation } from "@/components/Navigation";
import { CVSection } from "@/components/sections/CVSection";

const CV = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <CVSection />
      </main>
    </div>
  );
};

export default CV;
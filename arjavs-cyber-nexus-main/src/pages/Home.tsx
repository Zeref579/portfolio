import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
      </main>
    </div>
  );
};

export default Home;
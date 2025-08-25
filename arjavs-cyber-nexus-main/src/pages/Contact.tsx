import { Navigation } from "@/components/Navigation";
import { ContactSection } from "@/components/sections/ContactSection";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <ContactSection />
      </main>
    </div>
  );
};

export default Contact;
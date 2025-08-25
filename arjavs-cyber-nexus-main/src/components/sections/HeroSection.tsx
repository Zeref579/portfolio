import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Linkedin, Mail, Phone } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

export const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center parallax-section px-4 pt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-8 animate-slide-up overflow-hidden">
            <div className="space-y-8">
              <div className="w-full overflow-hidden">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-neon tracking-tight leading-tight">
                  Arjav C Prabhu
                </h1>
              </div>
              <p className="text-lg sm:text-xl lg:text-2xl text-foreground/80 leading-relaxed">
                Computer Science and Engineering student building the future with code
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-foreground/70">
                <Mail className="w-5 h-5 text-neon-cyan" />
                <span>arjav.prabhu@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground/70">
                <Phone className="w-5 h-5 text-neon-cyan" />
                <span>+91 6364510634</span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-neon hover:scale-105 transition-all duration-300 shadow-glow-cyan"
                onClick={() => window.open('https://www.linkedin.com/in/arjav-c-prabhu-377b84262', '_blank')}
              >
                <Linkedin className="w-5 h-5 mr-2" />
                Connect on LinkedIn
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-space-dark hover:scale-105 transition-all duration-300"
                onClick={() => window.open('https://github.com/primordial579', '_blank')}
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                </svg>
                View GitHub
              </Button>
            </div>
          </div>

          {/* Right Side - Profile Card */}
          <div className="flex justify-center lg:justify-end lg:ml-8 xl:ml-12">
            <Card className="card-3d p-8 max-w-md w-full animate-float">
              <div className="text-center space-y-6">
                <div className="relative group">
                  <div className="w-48 h-48 mx-auto rounded-full bg-gradient-neon p-1 animate-pulse-glow">
                    <div className="w-full h-full rounded-full bg-space-dark p-1 flex items-center justify-center">
                      <img 
                        src={profilePhoto} 
                        alt="Arjav C Prabhu" 
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-neon">Arjav C Prabhu</h3>
                  <p className="text-foreground/70">CS Engineering Student</p>
                  <p className="text-sm text-foreground/60">CGPA: 8.78</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

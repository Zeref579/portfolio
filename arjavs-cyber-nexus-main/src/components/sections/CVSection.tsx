import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Download, Eye } from "lucide-react";

export const CVSection = () => {
  const handleViewCV = () => {
    window.open('https://primordial579.github.io/CV/Arjav%20Resume.pdf', '_blank');
  };

  return (
    <section id="cv" className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl font-bold text-neon mb-4">Curriculum Vitae</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Download or view my complete professional resume
          </p>
        </div>

        <div className="flex justify-center">
          <Card className="card-3d max-w-md w-full group">
            <CardHeader className="text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-neon p-1 animate-pulse-glow group-hover:animate-rotate-3d">
                <div className="w-full h-full rounded-full bg-space-dark flex items-center justify-center">
                  <FileText className="w-12 h-12 text-neon-cyan" />
                </div>
              </div>
              <CardTitle className="text-neon-cyan mt-4">Professional Resume</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-2">
                <p className="text-foreground/80">
                  Complete overview of my education, experience, and skills
                </p>
                <p className="text-sm text-foreground/60">
                  Updated regularly with latest achievements
                </p>
              </div>


              {/* Action Button */}
              <div className="space-y-3">
                <Button 
                  onClick={handleViewCV}
                  className="w-full bg-gradient-neon hover:scale-105 transition-all duration-300 shadow-glow-cyan"
                >
                  <Download className="w-4 h-4 mr-2" />
                  View Resume
                </Button>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-space-light/30">
                <div className="text-center">
                  <div className="text-lg font-semibold text-neon-cyan">8.78</div>
                  <div className="text-xs text-foreground/60">CGPA</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-neon-purple">5+</div>
                  <div className="text-xs text-foreground/60">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-neon-blue">3+</div>
                  <div className="text-xs text-foreground/60">Certs</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional CV Information */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <Card className="card-3d">
            <CardHeader>
              <CardTitle className="text-neon-cyan">What's Included</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan mr-3" />
                  Complete education history
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan mr-3" />
                  Technical skills and certifications
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan mr-3" />
                  Project details and achievements
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan mr-3" />
                  Volunteer experience
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="card-3d">
            <CardHeader>
              <CardTitle className="text-neon-purple">Contact for Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 mb-4">
                Interested in discussing potential opportunities? Feel free to reach out!
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-neon-cyan">arjav.prabhu@gmail.com</p>
                <p className="text-neon-cyan">+91 6364510634</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

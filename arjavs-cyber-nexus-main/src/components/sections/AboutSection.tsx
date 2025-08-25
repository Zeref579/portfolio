import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, Globe, Users } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl font-bold text-neon mb-4">About Me</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Passionate about technology and innovation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Profile Section */}
          <Card className="card-3d">
            <CardHeader>
              <CardTitle className="flex items-center text-neon-cyan">
                <Users className="w-6 h-6 mr-2" />
                Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 leading-relaxed">
                Computer Science and Engineering Undergrad with a passion for technology 
                and innovation. Dedicated to learning cutting-edge technologies and 
                contributing to real world projects.
              </p>
            </CardContent>
          </Card>

          {/* Education Section */}
          <Card className="card-3d">
            <CardHeader>
              <CardTitle className="flex items-center text-neon-cyan">
                <BookOpen className="w-6 h-6 mr-2" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground">KS Institute of Technology</h4>
                <p className="text-sm text-foreground/70">Computer Science Engineering</p>
                <p className="text-neon-purple font-medium">CGPA: 8.78</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">BASE PU College</h4>
                <p className="text-sm text-foreground/70">Pre University Course</p>
                <p className="text-neon-purple font-medium">Percentage: 80.89%</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">SUDARSHAN VIDYA MANDIR SCHOOL</h4>
                <p className="text-sm text-foreground/70">Secondary Education</p>
                <p className="text-neon-purple font-medium">Percentage: 68.67%</p>
              </div>
            </CardContent>
          </Card>

          {/* Certifications Section */}
          <Card className="card-3d">
            <CardHeader>
              <CardTitle className="flex items-center text-neon-cyan">
                <Award className="w-6 h-6 mr-2" />
                Certifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground">CompTIA A+ Certification</h4>
                <p className="text-sm text-foreground/70 mb-2">NICT</p>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                  onClick={() => window.open('https://primordial579.github.io/CV/NICT.pdf', '_blank')}
                >
                  Check Credentials
                </Button>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">German Certifications</h4>
                <p className="text-sm text-foreground/70 mb-2">A1, A2 at Goethe Institute</p>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                  onClick={() => window.open('https://primordial579.github.io/CV/German%20certificates.pdf', '_blank')}
                >
                  Check Credentials
                </Button>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Python Certificates</h4>
                <p className="text-sm text-foreground/70 mb-2">Python Programming</p>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                  onClick={() => window.open('https://primordial579.github.io/CV/Python%20certificates.pdf', '_blank')}
                >
                  Check Credentials
                </Button>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">MS Office, Database and HTML Programming</h4>
                <p className="text-sm text-foreground/70 mb-2">Programming and Database Management</p>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                  onClick={() => window.open('https://primordial579.github.io/CV/MS%20office,%20Database%20and%20HTML%20Programming.pdf', '_blank')}
                >
                  Check Credentials
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Languages Section */}
          <Card className="card-3d">
            <CardHeader>
              <CardTitle className="flex items-center text-neon-cyan">
                <Globe className="w-6 h-6 mr-2" />
                Languages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["English", "Kannada", "Hindi", "German"].map((language) => (
                  <Badge key={language} variant="secondary" className="bg-space-light text-foreground">
                    {language}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Awards and Achievements Section */}
        <Card className="card-3d mt-8">
          <CardHeader>
            <CardTitle className="flex items-center text-neon-cyan">
              <Award className="w-6 h-6 mr-2" />
              Awards and Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground">Nisvaarth 5k Marathon 2023</h4>
              <p className="text-sm text-foreground/70 mb-2">Marathon Achievement</p>
              <Button 
                size="sm" 
                variant="outline"
                className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                onClick={() => window.open('https://primordial579.github.io/CV/Nisvaarth%205k%20marathon%202023.pdf', '_blank')}
              >
                Check Credentials
              </Button>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Nisvaarth 5k Marathon 2025</h4>
              <p className="text-sm text-foreground/70 mb-2">Marathon Achievement</p>
              <Button 
                size="sm" 
                variant="outline"
                className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                onClick={() => window.open('https://primordial579.github.io/CV/Nisvaarth%205k%20marathon%202025.pdf', '_blank')}
              >
                Check Credentials
              </Button>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Soft Skill Training</h4>
              <p className="text-sm text-foreground/70 mb-2">Communication and Personality Development</p>
              <Button 
                size="sm" 
                variant="outline"
                className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                onClick={() => window.open('https://primordial579.github.io/CV/Communication%20skill%20and%20personality%20development.pdf', '_blank')}
              >
                Check Credentials
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Volunteer Section */}
        <Card className="card-3d mt-8">
          <CardHeader>
            <CardTitle className="flex items-center text-neon-cyan">
              <Users className="w-6 h-6 mr-2" />
              Volunteer Experience
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {[
                "Great Bangalore Hackathon Organiser",
                "LogicFiesta Organiser", 
                "Ideathon Organiser"
              ].map((role) => (
                <Badge 
                  key={role} 
                  className="bg-gradient-neon text-background px-3 py-1"
                >
                  {role}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

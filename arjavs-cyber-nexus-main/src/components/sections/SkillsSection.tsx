import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code, Globe, Cloud, Users, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

const skillCategories = [
  {
    title: "Programming",
    icon: Code,
    skills: [
      { name: "JAVA", proficiency: 85 },
      { name: "C", proficiency: 78 },
      { name: "SQL", proficiency: 82 },
      { name: "Python", proficiency: 88 }
    ],
    color: "neon-cyan"
  },
  {
    title: "Web Technologies", 
    icon: Globe,
    skills: [
      { name: "HTML", proficiency: 92 },
      { name: "CSS", proficiency: 87 },
      { name: "JavaScript", proficiency: 83 },
      { name: "React.js", proficiency: 79 },
      { name: "Node.js", proficiency: 75 }
    ],
    color: "neon-purple"
  },
  {
    title: "Cloud & Tools",
    icon: Cloud,
    skills: [
      { name: "AWS", proficiency: 80 },
      { name: "VsCode", proficiency: 95 },
      { name: "EclipseIDE", proficiency: 85 },
      { name: "IntelliJ", proficiency: 82 },
      { name: "Docker", proficiency: 75 },
      { name: "Git", proficiency: 90 },
      { name: "SQLWorkbench", proficiency: 88 },
      { name: "AutoCAD", proficiency: 70 }
    ],
    color: "neon-blue"
  },
  {
    title: "Core Competencies",
    icon: Users,
    skills: [
      { name: "Communication", proficiency: 92 },
      { name: "Team collaboration", proficiency: 88 },
      { name: "Time management", proficiency: 85 },
      { name: "Adaptability", proficiency: 90 }
    ],
    color: "neon-cyan"
  }
];

export const SkillsSection = () => {
  const [animateProgress, setAnimateProgress] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateProgress(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="skills" className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl font-bold text-neon mb-4">Skills & Expertise</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={category.title} 
                className="card-3d group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <CardTitle className={`flex items-center text-${category.color}`}>
                    <IconComponent className="w-6 h-6 mr-3" />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4">
                    {category.skills.map((skill, skillIndex) => {
                      const isStringSkill = typeof skill === 'string';
                      const skillName = isStringSkill ? skill : skill.name;
                      const proficiency = isStringSkill ? null : skill.proficiency;
                      
                      return (
                        <div 
                          key={skillName}
                          className="relative group/skill"
                          style={{ animationDelay: `${(index * 0.2) + (skillIndex * 0.1)}s` }}
                        >
                          {/* Skill name and proficiency */}
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-foreground">
                              {skillName}
                            </span>
                            {proficiency && (
                              <span className={`text-${category.color} font-bold text-xs`}>
                                {proficiency}%
                              </span>
                            )}
                          </div>
                          
                          {/* Progress bar container */}
                          {proficiency && (
                            <div className="relative">
                              {/* Background bar */}
                              <div className="w-full h-2 bg-space-light/30 rounded-full overflow-hidden">
                                {/* Animated progress bar */}
                                <div 
                                  className={`
                                    h-full bg-gradient-to-r from-${category.color} to-neon-purple 
                                    rounded-full transition-all duration-1000 ease-out
                                  `}
                                  style={{ 
                                    width: animateProgress ? `${proficiency}%` : '0%',
                                    transitionDelay: `${(index * 0.2) + (skillIndex * 0.1) + 0.5}s`
                                  }}
                                />
                              </div>
                              {/* Glow effect on hover */}
                              <div 
                                className={`
                                  absolute inset-0 h-2 bg-gradient-to-r from-${category.color}/50 to-neon-purple/50 
                                  rounded-full blur-sm opacity-0 group-hover/skill:opacity-60
                                  transition-opacity duration-300
                                `}
                                style={{ width: `${proficiency}%` }}
                              />
                            </div>
                          )}
                          
                          {/* Show credentials button only for specific skills */}
                          {skillName === "CompTIA A+" && category.title !== "Cloud & Tools" && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="mt-2 w-full border-neon-blue/50 text-neon-blue hover:bg-neon-blue/10"
                              onClick={() => window.open('https://primordial579.github.io/CV/NICT.pdf', '_blank')}
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              Check Credentials
                            </Button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Interactive 3D skill visualization */}
        <div className="mt-16 text-center">
          <Card className="card-3d max-w-2xl mx-auto">
            <CardContent className="py-8">
              <h3 className="text-2xl font-semibold text-neon-cyan mb-6">
                Tech Stack Proficiency
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Java", "Python", "AWS", "Node.js"].map((tech, index) => (
                  <div key={tech} className="group cursor-pointer">
                    <div className="relative">
                      <div className="w-16 h-16 mx-auto rounded-full bg-gradient-neon p-0.5 group-hover:animate-rotate-3d">
                        <div className="w-full h-full rounded-full bg-space-dark flex items-center justify-center">
                          <span className="text-2xl">{tech === "Java" ? "☕" : tech === "Python" ? "🐍" : tech === "AWS" ? "☁️" : "⚡"}</span>
                        </div>
                      </div>
                      <p className="text-sm mt-2 text-foreground/80">{tech}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
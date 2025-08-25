import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, FileText, Cloud, Users, Brain, Github, BookOpen, BarChart3 } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI.D",
    description: "Built a comprehensive Cloud-Based Medical healthcare solution for managing patient medical records with secure cloud storage and real-time access.",
    longDescription: "Developed a full-stack web application that allows healthcare providers to securely store, access, and manage patient medical histories. Features include role-based access control, encrypted data storage, and real-time synchronization across multiple devices.",
    tech: ["Nodejs", "AWS", "SQL", "JavaScript","CSS"],
    icon: Cloud,
    color: "neon-cyan",
    githubLink: "https://github.com/Karthik-V-007/AI.D.git"
  },
  {
    id: 2,
    title: "AlumniConnect",
    description: "Developing a networking platform connecting students with alumni for mentorship and career guidance.",
    longDescription: "Building a social networking platform that bridges the gap between current students and alumni. Features include profile matching, mentorship programs, event management, and career opportunity sharing.",
    tech: ["Node.js", "Reactjs", "CSS", "TypeScript"],
    icon: Users,
    color: "neon-purple",
    certificateLink: "https://primordial579.github.io/CV/Certificate%20of%20publication.pdf",
    githubLink: "https://github.com/GururajVA/alumniconnect"
  },
  {
    id: 3,
    title: "Face Recognition Login System",
    description: "Built a Advanced face recognition system implementing Kernel Principal Component Analysis for improved accuracy.",
    longDescription: "Implemented a sophisticated face recognition system using Kernel PCA for dimensionality reduction and feature extraction. The system achieves high accuracy in face detection and recognition tasks.",
    tech: ["Python", "OpenCV", "Machine Learning", "KPCA"],
    icon: Brain,
    color: "neon-blue",
    githubLink: "https://github.com/Primordial579/Face-recognition.git",
    viewProjectLink: "https://primordial579.github.io/Face-recognition/facerecog.html"
  },
  {
    id: 4,
    title: "BookVault",
    description: "Built an interactive bookstore inventory dashboard built using modern HTML, CSS, and Firebase Realtime Database.",
    longDescription: "Developed a futuristic, interactive bookstore inventory dashboard built using modern HTML, CSS, and Firebase Realtime Database. It allows users to add, edit, delete, and search books in real-time, with animated visuals and responsive 3D design.",
    tech: ["HTML", "CSS", "Firebase", "JavaScript"],
    icon: BookOpen,
    color: "neon-cyan",
    githubLink: "https://github.com/Primordial579/Library-management.git",
    viewProjectLink: "https://primordial579.github.io/Library-management/Library-management.html"
  },
  {
    id: 5,
    title: "DSA Sorting Race",
    description: " Developed a JavaFX-based visualizer that compares multiple sorting algorithms in real-time using animated bars and race-style execution.",
    longDescription: "Built a JavaFX-based visualizer that compares multiple sorting algorithms in real-time using animated bars and race-style execution. The application provides an interactive way to understand algorithm performance and complexity through visual representation.",
    tech: ["Java", "JavaFX", "Algorithms", "Data Structures"],
    icon: BarChart3,
    color: "neon-purple",
    githubLink: "https://github.com/Primordial579/DSA-Sorting-race.git"
  },
  {
    id: 6,
    title: "ChaosCore",
    description: "Developed a fast-paced free-for-all Roblox arena game with 4–6 player lobbies featuring both gun and melee combat.",
    longDescription: "Developed a fast-paced free-for-all Roblox arena game with 4–6 player lobbies featuring both gun and melee combat. Implemented real-time leaderboards, responsive combat mechanics, and balanced weapon systems for casual play.",
    tech: ["Roblox Studio", "Lua Scripting"],
    icon: Users,
    color: "neon-cyan",
    viewProjectLink: "https://www.roblox.com/games/15031806240/ChaosCore"
  }
];

export const ProjectsSection = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const handleCardFlip = (projectId: number) => {
    setFlippedCard(flippedCard === projectId ? null : projectId);
  };

  return (
    <section id="projects" className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl font-bold text-neon mb-4">Projects</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Innovative solutions and creative implementations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            const isFlipped = flippedCard === project.id;
            
            return (
              <div 
                key={project.id}
                className="group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div 
                  className={`
                    relative w-full h-96 transition-transform duration-500 ease-in-out cursor-pointer
                    ${isFlipped ? '[transform:rotateY(180deg)]' : '[transform:rotateY(0deg)]'}
                  `}
                  onClick={() => handleCardFlip(project.id)}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front Side */}
                  <Card className={`
                    absolute inset-0 card-static [backface-visibility:hidden]
                    group-hover:shadow-glow-${project.color}
                  `}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <IconComponent className={`w-8 h-8 text-${project.color}`} />
                        <ExternalLink className="w-5 h-5 text-foreground/60" />
                      </div>
                      <CardTitle className={`text-${project.color} leading-tight`}>
                        {project.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-foreground/80 text-sm leading-relaxed">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge 
                            key={tech}
                            variant="secondary"
                            className="bg-space-light/50 text-foreground text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="absolute bottom-4 right-4">
                        <div className="text-xs text-foreground/50">Click to flip</div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Back Side */}
                  <Card className={`
                    absolute inset-0 card-static [transform:rotateY(180deg)] [backface-visibility:hidden]
                    group-hover:shadow-glow-${project.color}
                  `}>
                    <CardContent className="p-6 h-full flex flex-col justify-between">
                      <div>
                        <h3 className={`text-lg font-semibold text-${project.color} mb-4`}>
                          Detailed Overview
                        </h3>
                        <p className="text-foreground/80 text-sm leading-relaxed mb-6">
                          {project.longDescription}
                        </p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex gap-2">
                          {project.githubLink && (
                            <Button 
                              size="sm"
                              variant="outline"
                              className="flex-1 border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                              onClick={(e) => {
                                e.stopPropagation();
                                window.open(project.githubLink, '_blank');
                              }}
                            >
                              <Github className="w-4 h-4 mr-2" />
                              GitHub
                            </Button>
                          )}
                          
                          {project.viewProjectLink && (
                            <Button 
                              size="sm"
                              className="flex-1 bg-gradient-neon hover:scale-105 transition-all duration-300"
                              onClick={(e) => {
                                e.stopPropagation();
                                window.open(project.viewProjectLink, '_blank');
                              }}
                            >
                              <ExternalLink className="w-4 h-4 mr-2" />
                              {project.title === "ChaosCore" ? "View Game" : "View Project"}
                            </Button>
                          )}
                        </div>
                        
                        {project.certificateLink && (
                          <Button 
                            size="sm"
                            className="w-full bg-gradient-neon hover:scale-105 transition-all duration-300"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(project.certificateLink, '_blank');
                            }}
                          >
                            <FileText className="w-4 h-4 mr-2" />
                            Check Credentials
                          </Button>
                        )}
                        
                        <div className="text-center">
                          <div className="text-xs text-foreground/50">Click to flip back</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional project showcase */}
        <div className="mt-16 text-center">
          <Card className="card-3d max-w-4xl mx-auto">
            <CardContent className="py-8">
              <h3 className="text-2xl font-semibold text-neon-cyan mb-4">
                More Projects Coming Soon
              </h3>
              <p className="text-foreground/70 mb-6">
                Currently working on exciting new projects involving AI, cloud computing, and web technologies.
              </p>
              <div className="flex justify-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-neon animate-pulse-glow" />
                <div className="w-12 h-12 rounded-full bg-gradient-neon animate-pulse-glow" style={{ animationDelay: '0.2s' }} />
                <div className="w-12 h-12 rounded-full bg-gradient-neon animate-pulse-glow" style={{ animationDelay: '0.4s' }} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

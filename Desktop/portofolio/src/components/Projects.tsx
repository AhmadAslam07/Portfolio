import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const navigate = useNavigate();

  const projects = [
    {
      id: "instant-arabic",
      title: "Instant Arabic",
      description: "Multilingual Speech-to-Text Translation System with AI-powered word-by-word, meaning-based, and lesson modes.",
      technologies: ["React.js", "Laravel", "OpenAI API", "MySQL", "JWT"],
      featured: true
    },
    {
      id: "e-health",
      title: "E-Health System",
      description: "Comprehensive healthcare data management system with doctor appointments and AI chatbot-based disease guidance.",
      technologies: ["React.js", "Laravel", "MySQL", "AI Chatbot", "Healthcare API"],
      featured: true
    },
    {
      id: "job-search",
      title: "AI Job Search System",
      description: "Automated job search platform using Python and Playwright with AI-powered job filtering and analysis.",
      technologies: ["Python", "Playwright", "AI Analysis", "Web Scraping", "OpenAI"],
      featured: false
    },
    {
      id: "otomo",
      title: "Otomo Design Tool",
      description: "AI-powered design creative tool that converts text into design creatives with multi-language cloning capabilities.",
      technologies: ["React.js", "Laravel", "Indesign Server", "OpenAI API"],
      featured: true
    },
    {
      id: "ai-chatbots",
      title: "AI-Driven Chatbots",
      description: "Collection of intelligent chatbots built using Llama, Gemini, and OpenAI APIs for automated conversations.",
      technologies: ["Python", "Llama", "LangChain", "Gemini", "OpenAI", "NLP"],
      featured: false
    }
  ];

  const handleProjectClick = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing innovative solutions in web development, AI, and automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className={`bg-gradient-card shadow-card hover-lift cursor-pointer group ${
                project.featured ? "md:col-span-2 lg:col-span-1" : ""
              }`}
              
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => handleProjectClick(project.id)}
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  {project.featured && (
                    <Badge className="bg-gradient-hero text-white">
                      Featured
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="outline"
                        className="text-xs border-primary/20 text-muted-foreground hover:border-primary hover:text-primary transition-colors duration-200"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="bg-gradient-primary hover:shadow-card"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleProjectClick(project.id);
                    }}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Details
                  </Button>

                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      // GitHub link would go here
                    }}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => navigate("/projects")}
            className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 text-lg font-semibold"
          >
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;

import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Calendar, Users, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProjectsPage = () => {
  const navigate = useNavigate();

  const projects = [
    {
      id: "instant-arabic",
      title: "Instant Arabic",
      description: "Multilingual Speech-to-Text Translation System with AI-powered word-by-word, meaning-based, and lesson modes.",
      longDescription: "A comprehensive AI-powered platform that revolutionizes language learning and translation through advanced speech-to-text technology, providing multiple learning modes including word-by-word translation, contextual meaning analysis, and interactive lesson formats.",
      technologies: ["React.js", "Laravel", "OpenAI API", "MySQL", "JWT"],
      category: "AI Translation",
      featured: true,
      duration: "3 months",
      teamSize: "Solo Developer"
    },
    {
      id: "e-health",
      title: "E-Health System",
      description: "Comprehensive healthcare data management system with doctor appointments and AI chatbot-based disease guidance.",
      longDescription: "A complete healthcare data management system designed to streamline medical operations, featuring doctor appointment scheduling, patient record management, and AI-powered disease guidance through intelligent chatbot interactions.",
      technologies: ["React.js", "Laravel", "MySQL", "AI Chatbot", "Healthcare API"],
      category: "Healthcare",
      featured: true,
      duration: "4 months",
      teamSize: "Solo Developer"
    },
    {
      id: "job-search",
      title: "AI Job Search System",
      description: "Automated job search platform using Python and Playwright with AI-powered job filtering and analysis.",
      longDescription: "An advanced automated job search platform that uses Python and Playwright for web scraping, combined with AI-powered analysis to filter and rank job opportunities based on personalized criteria and keywords.",
      technologies: ["Python", "Playwright", "AI Analysis", "Web Scraping", "OpenAI"],
      category: "Automation",
      featured: false,
      duration: "2 months",
      teamSize: "Solo Developer"
    },
    {
      id: "otomo",
      title: "Otomo Design Tool",
      description: "AI-powered design creative tool that converts text into design creatives with multi-language cloning capabilities.",
      longDescription: "An innovative design tool that converts text descriptions into professional design creatives, featuring AI-powered multi-language cloning capabilities for instant localization and international creative campaigns.",
      technologies: ["React.js", "AI Design APIs", "Multi-language", "Creative Tools"],
      category: "Design AI",
      featured: true,
      duration: "3 months",
      teamSize: "Solo Developer"
    },
    {
      id: "ai-chatbots",
      title: "AI-Driven Chatbots",
      description: "Collection of intelligent chatbots built using Llama, Gemini, and OpenAI APIs for automated conversations.",
      longDescription: "A collection of sophisticated AI chatbots built using Llama, Gemini, and OpenAI APIs, designed for automated conversations, customer support, and intelligent user interactions across various domains.",
      technologies: ["Python", "Llama", "Gemini", "OpenAI", "NLP"],
      category: "AI Chatbots",
      featured: false,
      duration: "2 months",
      teamSize: "Solo Developer"
    }
  ];

  const handleProjectClick = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 pb-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              All Projects
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive showcase of innovative solutions in web development, AI, and automation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <Card 
                key={project.id} 
                className="bg-gradient-card shadow-card hover-lift cursor-pointer group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => handleProjectClick(project.id)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <Badge 
                      variant="secondary" 
                      className="bg-primary/10 text-primary"
                    >
                      {project.category}
                    </Badge>
                    {project.featured && (
                      <Badge className="bg-gradient-hero text-white">
                        Featured
                      </Badge>
                    )}
                  </div>
                  
                  <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-200 mb-2">
                    {project.title}
                  </CardTitle>
                  
                  <CardDescription className="text-muted-foreground leading-relaxed mb-4">
                    {project.longDescription}
                  </CardDescription>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {project.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {project.teamSize}
                    </div>
                    <div className="flex items-center">
                      <Zap className="h-4 w-4 mr-1" />
                      {project.category}
                    </div>
                  </div>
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
                      className="bg-gradient-primary hover:shadow-card flex-1"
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
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building } from "lucide-react";

const Experience = () => {
  const experience = {
    company: "High Tech Minds",
    position: "Full Stack Developer",
    duration: "Sep 2024 - Present",
    location: "On site",
    responsibilities: [
      "Built a full-stack AI-powered speech-to-text translation platform using React.JS, Laravel, and MySQL",
      "Integrated OpenAI and DeepSeek APIs for multilingual translation, including word-by-word, meaning-based, and lesson modes",
      "Developed secure RESTful APIs with JWT authentication and optimized database schema for efficient data handling",
      "Set up CI/CD pipelines with GitHub Actions and performed API testing using Postman and Laravel debugging tools",
      "Developed a module allowing users to convert text into different languages and generate images using AI",
      "Built and integrated AWS S3 services for secure, efficient, and cost-optimized file storage and retrieval",
      "Built and deployed AI-driven chatbots using Llama,RAG, Gemini, Deepseek, Claude, OpenAI APIs ",
      "Structured and refined raw datasets to improve accuracy and performance",
      "Built and deployed a job search system using Python and Playwright automation scripts with AI filtering"
    ],
    technologies: ["React.js", "Laravel", "MySQL", "OpenAI APIs", "AWS S3", "Python", "AI Integration", "JWT", "CI/CD"]
  };

  return (
    <section id="experience" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Work Experience
          </h2>
          <p className="text-xl text-muted-foreground">
            Professional journey in software development and AI solutions
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-primary"></div>
            
            {/* Experience Card */}
            <div className="relative animate-slide-up">
              {/* Timeline Dot */}
              <div className="absolute left-2 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-card"></div>
              
              <div className="ml-12 md:ml-0 md:w-1/2 md:pr-8">
                <Card className="bg-gradient-card shadow-card hover-lift">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">{experience.position}</h3>
                        <div className="flex items-center text-primary font-semibold mb-2">
                          <Building className="h-4 w-4 mr-2" />
                          {experience.company}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {experience.duration}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {experience.location}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold mb-3 text-foreground">Key Responsibilities & Achievements:</h4>
                      <ul className="space-y-2">
                        {experience.responsibilities.map((responsibility, index) => (
                          <li key={index} className="flex items-start text-muted-foreground">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold mb-3 text-foreground">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((tech) => (
                          <Badge 
                            key={tech} 
                            variant="secondary"
                            className="bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors duration-200"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
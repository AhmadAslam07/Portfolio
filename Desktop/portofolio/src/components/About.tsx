import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Brain, Globe, GitBranch } from "lucide-react";

const About = () => {
  const skills = [
    { category: "Frontend", icon: <Globe className="h-5 w-5" />, items: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind"] },
    { category: "Backend", icon: <Database className="h-5 w-5" />, items: ["Laravel", "Node.js", "SQL", "API Development", "MySQL"] },
    { category: "AI & Machine Learning", icon: <Brain className="h-5 w-5" />, items: ["Python", "Machine Learning", "GenAI", "LangChain", "APIs", "Natural Language Processing"] },
    { category: "DevOps & Tools", icon: <GitBranch className="h-5 w-5" />, items: ["Docker", "CI/CD Pipelines", "GitHub Actions", "AWS Services"] }, // New section
    { category: "Tools & Technologies", icon: <Code className="h-5 w-5" />, items: ["Git", "Docker", "AWS S3", "CI/CD", "Postman"] },
  ];

  const education = {
    degree: "Bachelor in Computer Science",
    university: "COMSATS University",
    location: "Islamabad"
  };

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about creating innovative solutions that bridge technology and real-world problems
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Professional Summary */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Professional Profile</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Highly motivated and detail-oriented Programmer with hands-on experience in Web Development and AI solutions. 
              Proficient in HTML, CSS, Tailwind, JavaScript, React.js, Laravel, and Node.js, with strong expertise in 
              database management, OOP, and API development.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Experienced in building AI-powered chatbots, automation scripts, and data processing tools using 
              Llama, RAG, Gemini, OpenAI, and modern APIs. Skilled at debugging complex code, collaborating within teams, 
              and delivering efficient, scalable, and innovative solutions.
            </p>

            {/* Education */}
            <Card className="bg-gradient-card shadow-card hover-lift">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold mb-2 text-foreground">Education</h4>
                <p className="text-lg font-medium text-primary">{education.degree}</p>
                <p className="text-muted-foreground">{education.university}</p>
                <p className="text-sm text-muted-foreground">{education.location}</p>
              </CardContent>
            </Card>
          </div>

          {/* Skills Grid */}
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Technical Skills</h3>
            <div className="grid gap-6">
              {skills.map((skillGroup, index) => (
                <Card key={skillGroup.category} className="bg-gradient-card shadow-card hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="p-2 bg-primary/10 rounded-lg mr-3">
                        {skillGroup.icon}
                      </div>
                      <h4 className="text-lg font-semibold text-foreground">{skillGroup.category}</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill) => (
                        <Badge 
                          key={skill} 
                          variant="secondary" 
                          className="bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors duration-200"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

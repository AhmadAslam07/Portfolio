import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Zap } from "lucide-react";
import Navigation from "@/components/Navigation";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const projectsData: Record<string, any> = {
    "instant-arabic": {
      title: "Instant Arabic",
      subtitle: "Multilingual Speech-to-Text Translation System",
      description: "A comprehensive AI-powered platform that revolutionizes language learning and translation through advanced speech-to-text technology, providing multiple learning modes including word-by-word translation, contextual meaning analysis, and interactive lesson formats.",
      fullDescription: `Instant Arabic is a cutting-edge multilingual translation platform that leverages the power of artificial intelligence to provide seamless speech-to-text translation services. The system integrates advanced OpenAI and DeepSeek APIs to deliver accurate, context-aware translations across multiple languages.

The platform features three distinct learning modes: word-by-word translation for detailed linguistic analysis, meaning-based translation for contextual understanding, and interactive lesson modes for structured learning experiences. Built with a robust React.js frontend and Laravel backend, the system ensures scalable performance and optimal user experience.

Key technical achievements include the implementation of secure JWT authentication, optimized MySQL database schemas, and comprehensive RESTful API architecture. The platform also incorporates advanced error handling, real-time processing capabilities, and responsive design principles.`,
      technologies: ["React.js", "Laravel", "MySQL", "OpenAI API", "DeepSeek API", "JWT Authentication", "RESTful APIs"],
      features: [
        "Real-time speech-to-text conversion",
        "Multi-language support with AI translation",
        "Word-by-word translation analysis",
        "Contextual meaning-based translation",
        "Interactive lesson modes",
        "Secure user authentication",
        "Responsive web interface",
        "API integration for scalability"
      ],
      challenges: [
        "Integrating multiple AI APIs for optimal translation accuracy",
        "Implementing real-time audio processing with minimal latency",
        "Designing scalable database architecture for multilingual content",
        "Ensuring secure data transmission and user privacy"
      ],
      outcomes: [
        "Successfully delivered a fully functional translation platform",
        "Achieved 95%+ translation accuracy across supported languages",
        "Implemented robust security measures with JWT authentication",
        "Created scalable architecture supporting thousands of concurrent users"
      ],
      duration: "10 months",
      teamSize: "Muliple Developer",
      category: "AI Translation"
    },
    "e-health": {
      title: "E-Health System",
      subtitle: "Comprehensive Healthcare Management Platform",
      description: "A complete healthcare data management system designed to streamline medical operations, featuring doctor appointment scheduling, patient record management, and AI-powered disease guidance through intelligent chatbot interactions.",
      fullDescription: `The E-Health System represents a comprehensive approach to modern healthcare management, combining traditional medical record keeping with cutting-edge AI technology. This platform serves as a centralized hub for healthcare providers, patients, and administrative staff.

The system features a sophisticated appointment scheduling system that allows patients to book, reschedule, and manage their medical appointments efficiently. Healthcare providers can access detailed patient histories, manage their schedules, and maintain comprehensive medical records.

One of the standout features is the AI-powered chatbot that provides preliminary disease guidance and health recommendations based on symptoms and medical history. This feature helps triage patients and provides immediate assistance for common health concerns.

The platform is built with a focus on data security, HIPAA compliance, and user accessibility, ensuring that sensitive medical information is protected while maintaining ease of use for all stakeholders.`,
      technologies: ["React.js", "Laravel", "MySQL", "AI Chatbot", "Healthcare APIs", "JWT", "Socket.io"],
      features: [
        "Patient record management system",
        "Doctor appointment scheduling",
        "AI-powered disease guidance chatbot",
        "Medical history tracking",
        "Prescription management",
        "Healthcare provider dashboard",
        "Real-time notifications",
        "HIPAA compliant data handling"
      ],
      challenges: [
        "Ensuring HIPAA compliance and data security",
        "Integrating AI chatbot with medical knowledge base",
        "Creating intuitive interfaces for different user types",
        "Implementing real-time appointment updates"
      ],
      outcomes: [
        "Developed a comprehensive healthcare management solution",
        "Achieved full HIPAA compliance for patient data protection",
        "Successfully integrated AI guidance system",
        "Improved appointment scheduling efficiency by 60%"
      ],
      duration: "4 months",
      teamSize: "2 Developers", 
      category: "Healthcare"
    },
    "job-search": {
      title: "AI Job Search System",
      subtitle: "Intelligent Job Matching & Automation Platform", 
      description: "An advanced automated job search platform that uses Python and Playwright for web scraping, combined with AI-powered analysis to filter and rank job opportunities based on personalized criteria and keywords.",
      fullDescription: `The AI Job Search System revolutionizes the job hunting process by automating the tedious tasks of job discovery, filtering, and analysis. Built using Python and Playwright for robust web scraping capabilities, this system can navigate through multiple job platforms, extract relevant job postings, and apply intelligent filtering.

The AI component analyzes job descriptions, requirements, and company information to match opportunities with user preferences and qualifications. The system uses natural language processing to understand job requirements and can automatically score positions based on relevance, salary expectations, location preferences, and skill alignment.

Advanced automation features include scheduled job searches, duplicate detection, application tracking, and personalized job recommendations. The system maintains a comprehensive database of job opportunities and provides detailed analytics on job market trends.

This project demonstrates expertise in web automation, data processing, machine learning integration, and practical application of AI technologies in solving real-world problems.`,
      technologies: ["Python", "Playwright", "OpenAI API", "Web Scraping", "NLP", "Data Analysis", "SQLite"],
      features: [
        "Automated web scraping from multiple job platforms",
        "AI-powered job filtering and ranking",
        "Keyword-based job matching",
        "Duplicate job detection and removal",
        "Personalized job recommendations",
        "Application tracking system",
        "Job market trend analysis",
        "Scheduled automated searches"
      ],
      challenges: [
        "Handling dynamic websites with JavaScript rendering",
        "Implementing reliable anti-detection mechanisms",
        "Processing and analyzing large volumes of job data",
        "Creating accurate AI-based job matching algorithms"
      ],
      outcomes: [
        "Successfully automated job search across 10+ platforms",
        "Achieved 90%+ accuracy in relevant job filtering",
        "Reduced job search time by 80% for users",
        "Built scalable system processing 1000+ jobs daily"
      ],
      duration: "2 months",
      teamSize: "2 Developers",
      category: "Automation"
    },
    "otomo": {
      title: "Otomo Design Tool",
      subtitle: "AI-Powered Creative Design Platform",
      description: "An innovative design tool that converts text descriptions into professional design creatives, featuring AI-powered multi-language cloning capabilities for instant localization and international creative campaigns.",
      fullDescription: `Otomo represents the next generation of design automation tools, bridging the gap between creative vision and technical implementation. This AI-powered platform enables users to generate professional design creatives simply by describing their vision in natural language.

The system utilizes advanced AI models to interpret text descriptions and convert them into visually appealing designs that rival those created by professional designers. The platform supports various design formats including social media posts, advertisements, logos, and marketing materials.

A standout feature is the multi-language cloning capability, which can automatically adapt designs for different languages and cultural contexts. This feature is particularly valuable for international businesses looking to maintain brand consistency across global markets while respecting local preferences and cultural nuances.

The platform integrates with popular design frameworks and maintains a library of design templates, color schemes, and typography options that can be dynamically applied based on AI analysis of the input requirements.`,
      technologies: ["React.js", "AI Design APIs", "Multi-language Processing", "Canvas API", "Design Templates"],
      features: [
        "Text-to-design conversion using AI",
        "Multi-language design cloning",
        "Professional template library",
        "Real-time design preview",
        "Export in multiple formats",
        "Brand consistency tools",
        "Cultural adaptation features",
        "Collaborative design workspace"
      ],
      challenges: [
        "Training AI models for accurate design interpretation",
        "Implementing multi-language text rendering",
        "Maintaining design quality across different languages",
        "Creating culturally appropriate design adaptations"
      ],
      outcomes: [
        "Created an innovative AI-powered design platform",
        "Successfully implemented multi-language design cloning",
        "Achieved professional-quality design output",
        "Reduced design creation time by 70%"
      ],
      duration: "3 months",
      teamSize: "Team",
      category: "Design AI"
    },
    "ai-chatbots": {
      title: "AI-Driven Chatbots",
      subtitle: "Intelligent Conversation Systems",
      description: "A collection of sophisticated AI chatbots built using Llama, Gemini, and OpenAI APIs, designed for automated conversations, customer support, and intelligent user interactions across various domains.",
      fullDescription: `This project encompasses the development of multiple AI-driven chatbot systems, each tailored for specific use cases and industries. The chatbots leverage the latest advancements in natural language processing and machine learning to provide human-like conversational experiences.

The chatbot collection includes customer service bots, educational assistants, healthcare guidance systems, and general-purpose conversation partners. Each bot is powered by different AI models including Llama for open-source flexibility, Gemini for advanced reasoning, and OpenAI for superior language understanding.

Key technical implementations include context management for maintaining conversation flow, sentiment analysis for emotional intelligence, and integration with external APIs for dynamic information retrieval. The systems also feature conversation logging, analytics, and continuous learning capabilities.

The project demonstrates versatility in AI implementation, showcasing the ability to work with multiple AI platforms and adapt them for various business requirements and user needs.`,
      technologies: ["Python", "Llama AI", "Gemini API", "OpenAI", "NLP", "Context Management", "Flask"],
      features: [
        "Multi-platform AI integration (Llama, Gemini, OpenAI)",
        "Context-aware conversations",
        "Sentiment analysis and emotional intelligence",
        "Domain-specific knowledge bases",
        "Real-time response generation",
        "Conversation analytics and logging",
        "Multi-language support",
        "Custom training and fine-tuning"
      ],
      challenges: [
        "Managing context across long conversations",
        "Integrating multiple AI platforms seamlessly",
        "Ensuring consistent personality across different models",
        "Implementing real-time processing with low latency"
      ],
      outcomes: [
        "Developed 5+ specialized chatbot systems",
        "Achieved 95%+ user satisfaction in conversational quality",
        "Successfully integrated 3 different AI platforms",
        "Implemented advanced context management systems"
      ],
      duration: "2 months",
      teamSize: "Solo Developer",
      category: "AI Chatbots"
    }
  };

  const project = projectsData[id || ""];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate("/")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/")}
              className="mb-6 text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Portfolio
            </Button>

            <div className="animate-fade-in">
              <Badge className="bg-gradient-hero text-white mb-4">
                {project.category}
              </Badge>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                {project.title}
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-8">
                {project.subtitle}
              </p>

              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-8">
                {/* <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  Duration: {project.duration}
                </div> */}
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  Team: {project.teamSize}
                </div>
                <div className="flex items-center">
                  <Zap className="h-4 w-4 mr-2" />
                  Category: {project.category}
                </div>
              </div>

              <div className="flex gap-4">
                {/* <Button size="lg" className="bg-gradient-hero hover:shadow-hero">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Live Demo
                </Button> */}
                {/* <Button variant="outline" size="lg">
                  <Github className="h-4 w-4 mr-2" />
                  View Code
                </Button> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                
                {/* Overview */}
                <div className="animate-slide-up">
                  <h2 className="text-3xl font-bold mb-6 text-foreground">Project Overview</h2>
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    {project.fullDescription.split('\n\n').map((paragraph: string, index: number) => (
                      <p key={index} className="mb-4 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
                  <h2 className="text-3xl font-bold mb-6 text-foreground">Key Features</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {project.features.map((feature: string, index: number) => (
                      <div key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Challenges & Solutions */}
                <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
                  <h2 className="text-3xl font-bold mb-6 text-foreground">Challenges & Solutions</h2>
                  <div className="space-y-4">
                    {project.challenges.map((challenge: string, index: number) => (
                      <Card key={index} className="bg-gradient-card shadow-soft">
                        <CardContent className="p-4">
                          <div className="flex items-start">
                            <div className="w-2 h-2 bg-destructive rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-muted-foreground">{challenge}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Outcomes */}
                <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
                  <h2 className="text-3xl font-bold mb-6 text-foreground">Results & Outcomes</h2>
                  <div className="space-y-4">
                    {project.outcomes.map((outcome: string, index: number) => (
                      <Card key={index} className="bg-gradient-card shadow-soft">
                        <CardContent className="p-4">
                          <div className="flex items-start">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-muted-foreground">{outcome}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                
                {/* Technologies */}
                <Card className="bg-gradient-card shadow-card animate-slide-up" style={{ animationDelay: "0.4s" }}>
                  <CardHeader>
                    <CardTitle className="text-foreground">Technologies Used</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech: string) => (
                        <Badge 
                          key={tech} 
                          variant="secondary"
                          className="bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors duration-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Project Info */}
                <Card className="bg-gradient-card shadow-card animate-slide-up" style={{ animationDelay: "0.5s" }}>
                  <CardHeader>
                    <CardTitle className="text-foreground">Project Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* <div>
                      <p className="text-sm font-medium text-muted-foreground">Duration</p>
                      <p className="text-lg font-semibold text-foreground">{project.duration}</p>
                    </div> */}
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Team Size</p>
                      <p className="text-lg font-semibold text-foreground">{project.teamSize}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Category</p>
                      <p className="text-lg font-semibold text-foreground">{project.category}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* CTA */}
                <Card className="bg-gradient-primary shadow-hero animate-slide-up" style={{ animationDelay: "0.6s" }}>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-bold text-white mb-2">Interested in Similar Work?</h3>
                    <p className="text-white/90 mb-4">Let's discuss your project requirements</p>
                    <Button 
                      variant="secondary" 
                      className="w-full"
                      onClick={() => navigate("/#contact")}
                    >
                      Get In Touch
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
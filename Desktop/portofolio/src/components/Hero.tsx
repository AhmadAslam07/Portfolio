import { Button } from "@/components/ui/button";
import { Download, ArrowDown, Code, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-mesh"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-primary opacity-20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-hero opacity-15 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-accent opacity-10 rounded-full blur-2xl animate-float" style={{ animationDelay: "4s" }}></div>
        
        {/* Floating Icons */}
        <div className="absolute top-1/5 right-1/5 animate-float" style={{ animationDelay: "1s" }}>
          <Code className="h-8 w-8 text-primary/30" />
        </div>
        <div className="absolute bottom-1/5 left-1/5 animate-float" style={{ animationDelay: "3s" }}>
          <Sparkles className="h-6 w-6 text-accent/40" />
        </div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Heading with Typing Effect */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent leading-tight animate-pulse-glow">
              Muhammad Ahmad
            </h1>
            <div className="h-1 w-32 bg-gradient-primary mx-auto rounded-full animate-scale-in"></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-8 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            Full Stack Developer & AI Engineer
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed font-light animate-slide-up" style={{ animationDelay: "0.5s" }}>
            As a passionate Full Stack Developer and AI Engineer, I specialize in creating powerful web applications and AI-driven solutions. With expertise in React.js, Laravel, machine learning, and advanced AI technologies, I deliver innovative solutions that push the boundaries of modern development.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-scale-in" style={{ animationDelay: "0.7s" }}>
            <Button 
              size="lg" 
              className="bg-gradient-hero text-primary-foreground hover:shadow-hero hover:scale-105 transition-all duration-300 px-10 py-6 text-xl font-semibold rounded-full"
              asChild
            >
              <Link to="/projects">
                <Sparkles className="mr-3 h-5 w-5" />
                View My Work
              </Link>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 px-10 py-6 text-xl font-semibold rounded-full"
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/Ahmad_CV.pdf';
                link.download = 'Muhammad_Ahmad_CV.pdf';
                link.click();
              }}
            >
              <Download className="mr-3 h-5 w-5" />
              Download CV
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce" style={{ animationDelay: "1s" }}>
            <Link
              to="/about"
              className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 transition-all duration-300 inline-block hover:scale-110 border border-primary/20"
            >
              <ArrowDown className="h-6 w-6 text-primary" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
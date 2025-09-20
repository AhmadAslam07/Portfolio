import { useState, useEffect } from "react";
import { Menu, X, Github, Mail, Phone, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Experience", path: "/experience" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? "bg-background/95 backdrop-blur-sm shadow-soft" : "bg-transparent"
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="font-display font-bold text-2xl bg-gradient-primary bg-clip-text text-transparent">
            Muhammad Ahmad
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`transition-all duration-300 font-medium text-lg hover:scale-105 ${
                  isActive(item.path) 
                    ? "text-primary font-semibold" 
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button variant="ghost" size="lg" asChild className="hover:scale-110 transition-transform">
              <a href="https://github.com/AhmadAslam07" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="lg" asChild className="hover:scale-110 transition-transform">
              <a href="mailto:ranaahmadaslam@gmail.com">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="lg" asChild className="hover:scale-110 transition-transform">
              <a href="tel:+923143696063">
                <Phone className="h-5 w-5" />
              </a>
            </Button>
            <Button 
              size="lg"
              className="bg-gradient-primary text-primary-foreground hover:shadow-hero hover:scale-105 transition-all duration-300 font-semibold px-6"
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/Ahmad_CV.pdf';
                link.download = 'Muhammad_Ahmad_CV.pdf';
                link.click();
              }}
            >
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-background/98 backdrop-blur-md border-t border-border shadow-soft">
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg transition-all duration-300 font-medium text-lg ${
                    isActive(item.path)
                      ? "text-primary bg-primary/10 font-semibold"
                      : "text-muted-foreground hover:text-primary hover:bg-muted/50"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex items-center justify-center space-x-6 px-4 py-4 border-t border-border/50 mt-4">
                <a href="https://github.com/AhmadAslam07" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                  <Github className="h-6 w-6 text-muted-foreground hover:text-primary" />
                </a>
                <a href="mailto:ranaahmadaslam@gmail.com" className="hover:scale-110 transition-transform">
                  <Mail className="h-6 w-6 text-muted-foreground hover:text-primary" />
                </a>
                <a href="tel:+923143696063" className="hover:scale-110 transition-transform">
                  <Phone className="h-6 w-6 text-muted-foreground hover:text-primary" />
                </a>
              </div>
              <Button 
                size="lg"
                className="w-full bg-gradient-primary text-primary-foreground hover:shadow-hero font-semibold"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/Ahmad_CV.pdf';
                  link.download = 'Muhammad_Ahmad_CV.pdf';
                  link.click();
                  setIsOpen(false);
                }}
              >
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
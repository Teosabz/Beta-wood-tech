import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-woodwork.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-wood-dark/95 via-wood-dark/80 to-wood-dark/60" />
      </div>
      
      <div className="container mx-auto px-4 z-10 text-center md:text-left">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl md:text-7xl font-bold text-cream mb-6 animate-fade-in">
            Quality Craftsmanship,
            <span className="block text-accent">Built to Last</span>
          </h1>
          <p className="text-xl md:text-2xl text-cream/90 mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Professional carpentry and interior finishing for homes and commercial spaces. 
            Custom cupboards, ceilings, wall panels, and woodwork installations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-white"
              asChild
            >
              <Link to="/project-request">
                Get a Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-cream hover:bg-cream/20"
              onClick={() => scrollToSection("services")}
            >
              Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

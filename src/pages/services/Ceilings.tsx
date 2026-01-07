import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ceiling1 from "@/assets/service-ceiling-1.jpg";
import ceiling2 from "@/assets/service-ceiling-2.jpg";
import ceilingModern from "@/assets/ceiling-modern-pvc.jpg";
import ceilingLuxury from "@/assets/ceiling-gypsum-luxury.jpg";
import ceilingOffice from "@/assets/ceiling-suspended-office.jpg";
import heroImage from "@/assets/hero-woodwork.jpg";

const processSteps = [
  {
    step: "1",
    title: "Consultation & Design",
    description: "We assess your space, discuss your vision, and create detailed design plans for your ceiling project.",
  },
  {
    step: "2",
    title: "Material Selection",
    description: "Choose from PVC, gypsum, or suspended ceiling options. We help you select the best materials for your needs.",
  },
  {
    step: "3",
    title: "Preparation & Framework",
    description: "Our team prepares the space and installs the framework structure to support your new ceiling.",
  },
  {
    step: "4",
    title: "Installation",
    description: "Professional installation of ceiling panels, bulkheads, and lighting features with precision and care.",
  },
  {
    step: "5",
    title: "Finishing & Inspection",
    description: "Clean finishing touches, quality inspection, and final walkthrough to ensure your complete satisfaction.",
  },
];

const features = [
  "PVC ceiling installations",
  "Gypsum board ceiling systems",
  "Suspended ceiling solutions",
  "Decorative bulkheads",
  "Integrated lighting features",
  "Acoustic ceiling treatments",
  "Moisture-resistant options",
  "Custom ceiling designs",
];

const Ceilings = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section
        className="relative h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-wood-dark/80" />
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream mb-4">
            Ceiling Solutions
          </h1>
          <p className="text-xl text-cream/90 max-w-2xl mx-auto">
            Transform your space with professional ceiling installations including PVC, gypsum, and suspended systems
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/")}
            className="mb-8"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-4xl font-bold text-foreground mb-6">
                Professional Ceiling Installations
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our ceiling installation services combine functionality with aesthetic appeal. Whether you're looking 
                for modern PVC panels, elegant gypsum designs, or practical suspended ceiling systems, we deliver 
                installations that enhance your space while meeting technical requirements.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Each ceiling project is carefully planned and executed with attention to lighting integration, 
                acoustic properties, and moisture resistance. We ensure clean lines, perfect finishes, and 
                installations that stand the test of time.
              </p>
              
              <h3 className="font-semibold text-2xl text-foreground mb-4">What We Offer</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <img
                src={ceiling1}
                alt="PVC Ceiling Installation"
                className="rounded-lg shadow-lg w-full"
              />
              <img
                src={ceiling2}
                alt="Gypsum Ceiling Design"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-wood-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Our Ceiling Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our portfolio of ceiling installations across residential and commercial spaces
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <img
                src={ceilingModern}
                alt="Modern PVC Ceiling with LED Lighting"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Modern PVC Ceiling</h3>
                <p className="text-sm text-muted-foreground">Clean white PVC with recessed LED lighting for contemporary living spaces</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <img
                src={ceilingLuxury}
                alt="Luxury Gypsum Ceiling with Decorative Molding"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Luxury Gypsum Design</h3>
                <p className="text-sm text-muted-foreground">Elegant gypsum ceiling with decorative molding and cove lighting</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <img
                src={ceilingOffice}
                alt="Suspended Ceiling for Office"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Commercial Suspended Ceiling</h3>
                <p className="text-sm text-muted-foreground">Suspended ceiling with wooden accents for modern office environments</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Our Installation Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From initial consultation to final inspection, we ensure a smooth and professional experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-xl mb-4">
                  {step.step}
                </div>
                <h3 className="font-semibold text-lg mb-2 text-card-foreground">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold mb-4">
            Ready to Transform Your Ceiling?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Get a free consultation and quote for your ceiling installation project
          </p>
          <Link to="/project-request">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
              Request a Quote
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Ceilings;

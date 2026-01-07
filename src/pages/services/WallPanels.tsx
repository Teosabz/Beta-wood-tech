import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import panel1 from "@/assets/service-panel-1.jpg";
import panel2 from "@/assets/service-panel-2.jpg";
import panelSlat from "@/assets/panel-slat-bedroom.jpg";
import panel3D from "@/assets/panel-3d-textured.jpg";
import panelCladding from "@/assets/panel-wood-cladding.jpg";
import panelsImg from "@/assets/portfolio-panels.jpg";

const processSteps = [
  {
    step: "1",
    title: "Design Consultation",
    description: "Explore wall panel styles, patterns, and materials to create your perfect feature wall.",
  },
  {
    step: "2",
    title: "Wall Preparation",
    description: "Assess and prepare your wall surface ensuring it's level and ready for panel installation.",
  },
  {
    step: "3",
    title: "Panel Fabrication",
    description: "Custom-cut panels to precise dimensions with your chosen wood type and finish.",
  },
  {
    step: "4",
    title: "Expert Installation",
    description: "Professional mounting with perfect alignment, spacing, and secure attachment.",
  },
  {
    step: "5",
    title: "Finishing Details",
    description: "Apply finishing touches, lighting integration, and quality inspection.",
  },
];

const features = [
  "Wooden slat wall systems",
  "Geometric panel designs",
  "3D textured wall panels",
  "Acoustic wood panels",
  "Feature wall installations",
  "Wall cladding solutions",
  "Decorative paneling",
  "Backlit panel systems",
  "Natural wood finishes",
  "Custom pattern designs",
];

const WallPanels = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section
        className="relative h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage: `url(${panelsImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-wood-dark/80" />
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream mb-4">
            Decorative Wall Panels
          </h1>
          <p className="text-xl text-cream/90 max-w-2xl mx-auto">
            Transform walls into stunning focal points with custom wood panels and feature wall designs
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
                Designer Wall Panel Solutions
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Elevate your interior spaces with decorative wall panels that add depth, texture, and 
                character to any room. From sleek wooden slats to intricate 3D designs, our wall panels 
                create stunning visual impact while serving functional purposes.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Each installation is tailored to your space, whether you're looking for acoustic solutions, 
                aesthetic enhancement, or complete wall transformation. We combine quality materials with 
                precise installation techniques to deliver exceptional results.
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
                src={panel1}
                alt="Wooden Slat Wall Panels"
                className="rounded-lg shadow-lg w-full"
              />
              <img
                src={panel2}
                alt="Geometric Panel Design"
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
              Wall Panel Installations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our decorative wall panel projects across different design styles
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <img
                src={panelSlat}
                alt="Wooden Slat Feature Wall"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Vertical Slat Wall</h3>
                <p className="text-sm text-muted-foreground">Warm wood slat feature wall with ambient backlight in bedroom</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <img
                src={panel3D}
                alt="3D Textured Wall Panels"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">3D Textured Panels</h3>
                <p className="text-sm text-muted-foreground">Geometric 3D panels creating dramatic visual impact in living room</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <img
                src={panelCladding}
                alt="Natural Wood Cladding"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Wood Cladding Wall</h3>
                <p className="text-sm text-muted-foreground">Natural wood veneer cladding with integrated TV mounting area</p>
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
              Professional wall panel installation from design concept to beautiful finished walls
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
            Create Your Dream Feature Wall
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us to explore wall panel options and get a custom quote
          </p>
          <Link to="/project-request">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
              Request Consultation
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WallPanels;

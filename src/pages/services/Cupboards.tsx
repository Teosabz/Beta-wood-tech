import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import cupboard1 from "@/assets/service-cupboard-1.jpg";
import cupboard2 from "@/assets/service-cupboard-2.jpg";
import cupboardWalkin from "@/assets/cupboard-walkin-closet.jpg";
import cupboardKitchen from "@/assets/cupboard-modern-kitchen.jpg";
import cupboardOffice from "@/assets/cupboard-office-storage.jpg";
import kitchenImg from "@/assets/portfolio-kitchen.jpg";

const processSteps = [
  {
    step: "1",
    title: "Space Assessment",
    description: "We measure your space and discuss your storage needs, lifestyle, and design preferences.",
  },
  {
    step: "2",
    title: "Custom Design",
    description: "Create detailed 3D designs for your cupboards, selecting materials, finishes, and internal fittings.",
  },
  {
    step: "3",
    title: "Manufacturing",
    description: "Precision manufacturing of custom cabinetry using quality materials and expert craftsmanship.",
  },
  {
    step: "4",
    title: "Professional Installation",
    description: "Expert installation ensuring perfect alignment, smooth operation, and secure mounting.",
  },
  {
    step: "5",
    title: "Final Touches",
    description: "Hardware fitting, adjustments, and thorough cleaning for a flawless finish.",
  },
];

const features = [
  "Kitchen cabinetry & islands",
  "Walk-in wardrobe systems",
  "Built-in bedroom wardrobes",
  "Office storage solutions",
  "Entertainment units",
  "Laundry room cabinets",
  "Pantry organization systems",
  "Custom drawer configurations",
  "Soft-close mechanisms",
  "LED lighting integration",
];

const Cupboards = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section
        className="relative h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage: `url(${kitchenImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-wood-dark/80" />
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream mb-4">
            Fitted Cupboards
          </h1>
          <p className="text-xl text-cream/90 max-w-2xl mx-auto">
            Custom cabinetry solutions for kitchens, wardrobes, and storage spaces tailored to your needs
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
                Custom Fitted Cabinetry
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Transform your living spaces with bespoke fitted cupboards designed to maximize storage and 
                complement your interior style. From modern kitchens to organized wardrobes, we create 
                functional and beautiful cabinetry solutions.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Every cupboard is custom-designed to fit your exact space dimensions and requirements. 
                We use premium materials, quality hardware, and skilled craftsmanship to deliver installations 
                that combine durability with aesthetic appeal.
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
                src={cupboard1}
                alt="Kitchen Cabinetry"
                className="rounded-lg shadow-lg w-full"
              />
              <img
                src={cupboard2}
                alt="Wardrobe System"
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
              Our Cabinetry Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our custom cupboard installations for kitchens, wardrobes, and storage spaces
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <img
                src={cupboardWalkin}
                alt="Walk-in Closet System"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Luxury Walk-in Closet</h3>
                <p className="text-sm text-muted-foreground">Custom wardrobe system with LED lighting and organized storage</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <img
                src={cupboardKitchen}
                alt="Contemporary Kitchen Cabinetry"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Modern Kitchen Cabinetry</h3>
                <p className="text-sm text-muted-foreground">Handleless dark wood cabinets with premium marble countertops</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <img
                src={cupboardOffice}
                alt="Office Storage Solutions"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Office Storage System</h3>
                <p className="text-sm text-muted-foreground">Built-in storage with desk area and professional filing systems</p>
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
              Our Design & Installation Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From concept to completion, we handle every detail of your custom cabinetry project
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
            Ready for Custom Cabinetry?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Schedule a consultation to discuss your fitted cupboard project
          </p>
          <Link to="/project-request">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cupboards;

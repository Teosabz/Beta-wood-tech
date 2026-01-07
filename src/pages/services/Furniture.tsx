import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import furniture1 from "@/assets/service-furniture-1.jpg";
import furniture2 from "@/assets/service-furniture-2.jpg";
import furnitureDining from "@/assets/furniture-dining-set.jpg";
import furnitureEntertainment from "@/assets/furniture-entertainment-unit.jpg";
import furnitureOffice from "@/assets/furniture-office-desk.jpg";
import furnitureImg from "@/assets/portfolio-furniture.jpg";

const processSteps = [
  {
    step: "1",
    title: "Design Brief",
    description: "Discuss your vision, requirements, and space to create a detailed design brief for your furniture.",
  },
  {
    step: "2",
    title: "Concept & Sketches",
    description: "We create detailed sketches and 3D renderings to visualize your custom furniture piece.",
  },
  {
    step: "3",
    title: "Material Selection",
    description: "Choose wood types, finishes, hardware, and other materials that match your style.",
  },
  {
    step: "4",
    title: "Craftsmanship",
    description: "Skilled artisans handcraft your furniture using traditional techniques and modern precision.",
  },
  {
    step: "5",
    title: "Delivery & Setup",
    description: "Professional delivery and installation ensuring your custom furniture is perfectly placed.",
  },
];

const features = [
  "Custom dining tables",
  "Bespoke wardrobes",
  "Entertainment units",
  "Office desks & storage",
  "Bedroom furniture sets",
  "Coffee & side tables",
  "Shelving systems",
  "TV stands & consoles",
  "Study furniture",
  "Reception counters",
  "Display cabinets",
  "Built-in seating",
];

const Furniture = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section
        className="relative h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage: `url(${furnitureImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-wood-dark/80" />
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream mb-4">
            Custom Woodwork & Furniture
          </h1>
          <p className="text-xl text-cream/90 max-w-2xl mx-auto">
            Bespoke furniture pieces handcrafted to your exact specifications with expert craftsmanship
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
                Bespoke Furniture Design
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our custom furniture service brings your vision to life with handcrafted pieces that perfectly 
                fit your space and style. From contemporary designs to classic craftsmanship, we create 
                furniture that's both functional and beautiful.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Each piece is made to order using premium wood and materials, with careful attention to 
                joinery, finish, and detail. Whether you need a statement dining table, custom entertainment 
                unit, or complete room furnishing, we deliver exceptional quality and lasting value.
              </p>
              
              <h3 className="font-semibold text-2xl text-foreground mb-4">What We Create</h3>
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
                src={furniture1}
                alt="Custom Dining Table"
                className="rounded-lg shadow-lg w-full"
              />
              <img
                src={furniture2}
                alt="Entertainment Unit"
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
              Custom Furniture Portfolio
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Handcrafted furniture pieces designed and built for unique spaces
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <img
                src={furnitureDining}
                alt="Custom Dining Set"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Bespoke Dining Table</h3>
                <p className="text-sm text-muted-foreground">Handcrafted dining table with matching chairs in premium wood</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <img
                src={furnitureEntertainment}
                alt="Entertainment Center"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Built-in Entertainment Unit</h3>
                <p className="text-sm text-muted-foreground">Custom TV unit with integrated shelving and storage cabinets</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <img
                src={furnitureOffice}
                alt="Home Office Desk"
                className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-semibold text-lg">Custom Office Workspace</h3>
                <p className="text-sm text-muted-foreground">Bespoke desk with built-in storage and shelving system</p>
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
              Our Crafting Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From initial concept to final delivery, every step is handled with expertise and care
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
            Commission Your Custom Furniture
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let's discuss your furniture project and create something truly unique
          </p>
          <Link to="/project-request">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
              Start Your Project
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Furniture;

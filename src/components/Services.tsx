import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layers, Box, Grid3x3, Hammer, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Layers,
    title: "Ceilings",
    description: "Modern PVC, luxurious gypsum, commercial suspended systems, coffered designs, exposed beam restoration, and traditional tray ceilings. From contemporary LED features to classic crown molding and ornate plasterwork.",
    link: "/services/ceilings",
  },
  {
    icon: Box,
    title: "Fitted Cupboards",
    description: "Contemporary modular kitchens, built-in wardrobes, office filing systems, walk-in closets, traditional pantry cupboards, vintage-style cabinets, and classic wooden storage solutions with modern or period hardware.",
    link: "/services/cupboards",
  },
  {
    icon: Grid3x3,
    title: "Decorative Wall Panels",
    description: "Modern 3D textured panels, wooden slat walls, contemporary cladding, acoustic treatments, wainscoting, traditional wood paneling, Victorian-style dado rails, rustic shiplap, and classic raised panel designs.",
    link: "/services/wall-panels",
  },
  {
    icon: Hammer,
    title: "Custom Woodwork",
    description: "Bespoke contemporary furniture, minimalist designs, traditional handcrafted pieces, vintage-inspired cabinets, colonial-style tables, classic bookcases, and period reproduction furniture with modern functionality.",
    link: "/services/furniture",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            What We Offer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Complete carpentry and interior finishing solutions with skilled craftsmanship and attention to detail
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-border flex flex-col"
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-xl mb-3 text-card-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4 flex-grow">{service.description}</p>
                <Link to={service.link}>
                  <Button variant="ghost" className="w-full justify-between group">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;

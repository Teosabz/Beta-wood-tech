import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import woodOak from "@/assets/wood-oak.jpg";
import woodWalnut from "@/assets/wood-walnut.jpg";
import woodMaple from "@/assets/wood-maple.jpg";
import woodMahogany from "@/assets/wood-mahogany.jpg";
import finishWhite from "@/assets/finish-white.jpg";
import finishGloss from "@/assets/finish-gloss.jpg";
import hardwareCollection from "@/assets/hardware-collection.jpg";
import hardwareHinges from "@/assets/hardware-hinges.jpg";

const Materials = () => {
  const [selectedCategory, setSelectedCategory] = useState("wood");
  const navigate = useNavigate();

  const woodTypes = [
    {
      name: "Oak",
      image: woodOak,
      description: "Classic hardwood with prominent grain patterns. Extremely durable and versatile for traditional and modern designs.",
      characteristics: ["Hardwearing", "Beautiful grain", "Medium to light tone"],
      applications: ["Cabinetry", "Furniture", "Flooring", "Decorative panels"]
    },
    {
      name: "Walnut",
      image: woodWalnut,
      description: "Premium dark hardwood prized for its rich color and fine grain. Perfect for luxury finishes and statement pieces.",
      characteristics: ["Rich brown color", "Smooth texture", "Luxury appearance"],
      applications: ["Custom furniture", "Wall panels", "Premium cabinetry", "Feature pieces"]
    },
    {
      name: "Maple",
      image: woodMaple,
      description: "Light-colored hardwood with subtle grain. Ideal for contemporary minimalist designs and bright spaces.",
      characteristics: ["Light cream color", "Fine grain", "Modern aesthetic"],
      applications: ["Modern kitchens", "Office furniture", "Light cabinetry", "Clean finishes"]
    },
    {
      name: "Mahogany",
      image: woodMahogany,
      description: "Exotic hardwood with reddish-brown tones. Traditional choice for elegant and prestigious installations.",
      characteristics: ["Reddish-brown color", "Premium quality", "Traditional elegance"],
      applications: ["Executive furniture", "Traditional cabinetry", "Luxury finishes", "Classic interiors"]
    }
  ];

  const finishes = [
    {
      name: "Natural Wood Finish",
      image: finishGloss,
      description: "Clear protective coating that enhances the wood's natural beauty. Available in matte, satin, or gloss.",
      characteristics: ["Shows wood grain", "Multiple sheen levels", "Protective coating"],
      options: ["Matte", "Satin", "Semi-gloss", "High gloss"]
    },
    {
      name: "Painted Finishes",
      image: finishWhite,
      description: "Solid color finishes in any shade. Perfect for modern designs and matching existing décor.",
      characteristics: ["Unlimited color options", "Clean modern look", "Smooth surface"],
      options: ["Pure white", "Off-white", "Custom colors", "Two-tone combinations"]
    }
  ];

  const hardware = [
    {
      name: "Handles & Knobs",
      image: hardwareCollection,
      description: "Wide selection of cabinet handles, pulls, and knobs in various styles and finishes.",
      options: [
        "Brushed nickel - Modern and versatile",
        "Matte black - Contemporary and bold",
        "Brass/Gold - Classic and luxurious",
        "Chrome - Sleek and reflective",
        "Stainless steel - Durable and timeless"
      ]
    },
    {
      name: "Hinges & Mechanisms",
      image: hardwareHinges,
      description: "Quality hardware for smooth operation and longevity. All installations include soft-close technology.",
      options: [
        "Soft-close hinges - Quiet and smooth",
        "European cup hinges - Hidden and adjustable",
        "Drawer runners - Full extension slides",
        "Push-to-open mechanisms - Handle-free design",
        "Lift systems - For overhead cabinets"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 bg-gradient-to-br from-wood-50 to-cream-50">
        <div className="container mx-auto max-w-6xl">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="mb-8"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div className="text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-wood-900">
              Materials & Finishes
            </h1>
            <p className="text-xl text-wood-600 max-w-2xl mx-auto">
              Explore our extensive collection of premium wood types, finishes, and hardware options. Every project is customized to your style and specifications.
            </p>
          </div>
        </div>
      </section>

      {/* Materials Showcase */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <Tabs defaultValue="wood" className="space-y-12" onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 h-14">
              <TabsTrigger value="wood" className="text-base">Wood Types</TabsTrigger>
              <TabsTrigger value="finishes" className="text-base">Finishes</TabsTrigger>
              <TabsTrigger value="hardware" className="text-base">Hardware</TabsTrigger>
            </TabsList>

            {/* Wood Types */}
            <TabsContent value="wood" className="space-y-8 animate-fade-in">
              <div className="text-center space-y-4 mb-12">
                <h2 className="text-3xl font-display font-bold text-wood-900">Premium Wood Selection</h2>
                <p className="text-wood-600 max-w-2xl mx-auto">
                  We source high-quality hardwoods for durability, beauty, and long-lasting performance.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {woodTypes.map((wood, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img 
                        src={wood.image} 
                        alt={wood.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-2xl font-display font-bold text-wood-900">{wood.name}</h3>
                      <p className="text-wood-600">{wood.description}</p>
                      
                      <div>
                        <h4 className="font-semibold text-wood-800 mb-2">Key Characteristics:</h4>
                        <ul className="space-y-1">
                          {wood.characteristics.map((char, idx) => (
                            <li key={idx} className="text-wood-600 text-sm flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-wood-600"></span>
                              {char}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-wood-800 mb-2">Best For:</h4>
                        <div className="flex flex-wrap gap-2">
                          {wood.applications.map((app, idx) => (
                            <span key={idx} className="px-3 py-1 bg-wood-100 text-wood-700 rounded-full text-sm">
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Finishes */}
            <TabsContent value="finishes" className="space-y-8 animate-fade-in">
              <div className="text-center space-y-4 mb-12">
                <h2 className="text-3xl font-display font-bold text-wood-900">Professional Finishes</h2>
                <p className="text-wood-600 max-w-2xl mx-auto">
                  Choose from natural finishes that highlight the wood or custom colors to match your design vision.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {finishes.map((finish, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img 
                        src={finish.image} 
                        alt={finish.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-2xl font-display font-bold text-wood-900">{finish.name}</h3>
                      <p className="text-wood-600">{finish.description}</p>
                      
                      <div>
                        <h4 className="font-semibold text-wood-800 mb-2">Features:</h4>
                        <ul className="space-y-1">
                          {finish.characteristics.map((char, idx) => (
                            <li key={idx} className="text-wood-600 text-sm flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-wood-600"></span>
                              {char}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-wood-800 mb-2">Available Options:</h4>
                        <div className="flex flex-wrap gap-2">
                          {finish.options.map((option, idx) => (
                            <span key={idx} className="px-3 py-1 bg-wood-100 text-wood-700 rounded-full text-sm">
                              {option}
                            </span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Hardware */}
            <TabsContent value="hardware" className="space-y-8 animate-fade-in">
              <div className="text-center space-y-4 mb-12">
                <h2 className="text-3xl font-display font-bold text-wood-900">Quality Hardware</h2>
                <p className="text-wood-600 max-w-2xl mx-auto">
                  Premium handles, hinges, and mechanisms that combine functionality with style. All installations include soft-close technology.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {hardware.map((hw, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img 
                        src={hw.image} 
                        alt={hw.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-2xl font-display font-bold text-wood-900">{hw.name}</h3>
                      <p className="text-wood-600">{hw.description}</p>
                      
                      <div>
                        <h4 className="font-semibold text-wood-800 mb-2">Options Include:</h4>
                        <ul className="space-y-2">
                          {hw.options.map((option, idx) => (
                            <li key={idx} className="text-wood-600 text-sm flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-wood-600 mt-2"></span>
                              <span>{option}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-4xl font-display font-bold text-primary-foreground">Ready to Start Your Project?</h2>
          <p className="text-xl text-primary-foreground/90">
            Let's discuss your material preferences and create something beautiful together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/project-request">Get a Quote</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link to="/">View Our Work</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Materials;

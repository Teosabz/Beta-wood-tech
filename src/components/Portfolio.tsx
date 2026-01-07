import kitchenImg from "@/assets/portfolio-kitchen.jpg";
import wardrobeImg from "@/assets/portfolio-wardrobe.jpg";
import panelsImg from "@/assets/portfolio-panels.jpg";
import furnitureImg from "@/assets/portfolio-furniture.jpg";

const portfolioItems = [
  {
    image: kitchenImg,
    title: "Modern Kitchen Cabinetry",
    category: "Kitchen",
  },
  {
    image: wardrobeImg,
    title: "Custom Fitted Wardrobes",
    category: "Bedroom",
  },
  {
    image: panelsImg,
    title: "Decorative Wall Panels & Ceiling",
    category: "Living Room",
  },
  {
    image: furnitureImg,
    title: "Bespoke Office Furniture",
    category: "Office",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our portfolio of completed projects showcasing quality craftsmanship and attention to detail
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-wood-dark/90 via-wood-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-sm font-medium text-accent mb-1">{item.category}</p>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

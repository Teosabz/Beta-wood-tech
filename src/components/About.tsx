import { CheckCircle } from "lucide-react";

const highlights = [
  "Skilled, experienced craftsmanship",
  "Clean finishing and durable construction",
  "Custom designs to suit your space and style",
  "Reliable timelines and professional service",
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Why Choose Beta-Wood Tech
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Beta-Wood Tech is a quality-driven carpentry and interior finishing company specializing 
              in custom wood and décor solutions for homes and commercial spaces. We bring together 
              craftsmanship, precision, and modern design to create installations that are both 
              functional and visually appealing.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our work is built to last, using durable materials and skilled workmanship to deliver 
              results our clients can rely on. Whether you are renovating, building new, or upgrading 
              your interior, our team ensures a clean finish and professional service from concept to completion.
            </p>
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-foreground font-medium">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-primary/5 rounded-2xl p-8 border-2 border-primary/20">
              <div className="space-y-6">
                <div className="bg-card p-6 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-2xl text-accent mb-2">15+</h3>
                  <p className="text-muted-foreground">Years of Experience</p>
                </div>
                <div className="bg-card p-6 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-2xl text-accent mb-2">500+</h3>
                  <p className="text-muted-foreground">Projects Completed</p>
                </div>
                <div className="bg-card p-6 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-2xl text-accent mb-2">100%</h3>
                  <p className="text-muted-foreground">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

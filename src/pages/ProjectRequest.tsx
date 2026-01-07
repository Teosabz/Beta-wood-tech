import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectRequestForm from "@/components/ProjectRequestForm";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const ProjectRequest = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-12 px-4 bg-gradient-to-br from-wood-50 to-cream-50">
        <div className="container mx-auto max-w-4xl">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="mb-8"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-wood-900 mb-6">
              Start Your Project
            </h1>
            <p className="text-xl text-wood-600 max-w-2xl mx-auto">
              Tell us about your project and we'll provide a detailed quote tailored to your needs
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 px-4 bg-background">
        <div className="container mx-auto">
          <ProjectRequestForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectRequest;

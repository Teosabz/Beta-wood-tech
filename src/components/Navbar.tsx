import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    
    // If we're not on the home page, navigate there first
    if (location.pathname !== "/") {
      navigate("/");
      // Wait for navigation then scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      // Already on home page, just scroll
      const element = document.getElementById(sectionId);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-wood-dark/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="font-display text-2xl font-bold text-cream">
            Beta-Wood Tech
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavigation("services")}
              className="text-cream/90 hover:text-cream transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => handleNavigation("portfolio")}
              className="text-cream/90 hover:text-cream transition-colors"
            >
              Portfolio
            </button>
            <Link
              to="/materials"
              className="text-cream/90 hover:text-cream transition-colors"
            >
              Materials
            </Link>
            <button
              onClick={() => handleNavigation("about")}
              className="text-cream/90 hover:text-cream transition-colors"
            >
              About
            </button>
            <Button
              onClick={() => handleNavigation("contact")}
              variant="ghost"
              className="text-cream/90 hover:text-cream hover:bg-cream/10"
            >
              Contact
            </Button>
            <Button
              asChild
              className="bg-accent hover:bg-accent/90 text-white"
            >
              <Link to="/project-request">Request Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-cream"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 bg-wood-dark/95 backdrop-blur-sm">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => handleNavigation("services")}
                className="text-cream/90 hover:text-cream transition-colors text-left"
              >
                Services
              </button>
              <button
                onClick={() => handleNavigation("portfolio")}
                className="text-cream/90 hover:text-cream transition-colors text-left"
              >
                Portfolio
              </button>
              <Link
                to="/materials"
                className="text-cream/90 hover:text-cream transition-colors text-left"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Materials
              </Link>
              <button
                onClick={() => handleNavigation("about")}
                className="text-cream/90 hover:text-cream transition-colors text-left"
              >
                About
              </button>
              <button
                onClick={() => handleNavigation("contact")}
                className="text-cream/90 hover:text-cream transition-colors text-left"
              >
                Contact
              </button>
              <Button
                asChild
                className="bg-accent hover:bg-accent/90 text-white w-full"
              >
                <Link to="/project-request" onClick={() => setIsMobileMenuOpen(false)}>
                  Request Quote
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

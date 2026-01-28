import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Hotel", path: "/hotel" },
  { name: "Rooms", path: "/rooms" },
  { name: "Banquet", path: "/banquet" },
  { name: "Dining", path: "/dining" },
  { name: "Gallery", path: "/gallery" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      // UPDATED: Changed bg-secondary/98 to bg-[#103e31]
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#103e31] backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-center group">
          <span className={`font-display text-2xl md:text-3xl tracking-[0.3em] transition-colors duration-300 ${
            scrolled ? "text-[#FCECC7]" : "text-cream"
          }`}>
            SVAYAM
          </span>
          <span className={`text-[10px] tracking-[0.4em] font-body uppercase transition-colors duration-300 ${
            scrolled ? "text-cream/80" : "text-cream/70"
          }`}>
            Truly Yours
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex  items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative font-body text-sm tracking-widest  uppercase transition-colors duration-300 group ${
                location.pathname === link.path
                  ? "text-[#FCECC7] "
                  : scrolled ? "text-cream/90 hover:text-[#FCECC7]" : "text-cream/80 hover:text-[#FCECC7]"
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-0 h-px bg-[#FCECC7] transition-all duration-300 group-hover:w-full ${
                location.pathname === link.path ? "w-full" : ""
              }`} />
            </Link>
          ))}
        </div>

        {/* Contact Button - Desktop */}
        <div className="hidden lg:flex items-center cursor-pointer gap-4">
          <a href="tel:+919999999999" className={`flex items-center gap-2 font-body text-sm transition-colors ${
            scrolled ? "text-cream/80" : "text-cream/70"
          }`}>
            <Phone className="w-4 h-4" />
            +91 99999 99999
          </a>
          <Button variant={scrolled ? "gold" : "hero-outline"} size="sm">
            Book Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-cream p-2"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            // UPDATED: Changed bg-secondary/98 to bg-[#103e31]
            className="lg:hidden bg-[#103e31] backdrop-blur-md"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={`font-body text-lg tracking-widest uppercase ${
                      location.pathname === link.path
                        ? "text-gold"
                        : "text-cream/80"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="pt-4 border-t border-cream/10"
              >
                <Button variant="gold" className="w-full">
                  Book Now
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
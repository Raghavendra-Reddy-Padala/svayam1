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
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" }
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

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Prevent BODY scroll, but allow MENU scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-[#103e31] shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between relative z-50">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center group">
            <span className={`font-display text-2xl md:text-3xl tracking-[0.3em] transition-colors duration-300 ${
              scrolled || isOpen ? "text-[#FCECC7]" : "text-cream"
            }`}>
              SVAYAM
            </span>
            <span className={`text-[10px] tracking-[0.4em] font-body uppercase transition-colors duration-300 ${
              scrolled || isOpen ? "text-cream/80" : "text-cream/70"
            }`}>
              Truly Yours
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative font-body text-sm tracking-widest uppercase transition-colors duration-300 group ${
                  location.pathname === link.path
                    ? "text-[#FCECC7]"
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

          {/* Desktop Contact Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+919666504111" className={`flex items-center gap-2 font-body text-sm transition-colors ${
              scrolled ? "text-cream/80" : "text-cream/70"
            }`}>
              <Phone className="w-4 h-4" />
              +91 96665 04111
            </a>
            <Link to="/contact">
              <Button variant={scrolled ? "gold" : "hero-outline"} size="sm">
                Book Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-[#FCECC7] p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            // FIX: Added 'overflow-y-auto' and 'max-h-screen' here
            className="fixed inset-0 z-40 bg-[#103e31] lg:hidden flex flex-col pt-24 pb-8 px-6 overflow-y-auto max-h-screen"
          >
            {/* Added 'min-h-min' to ensure flex layout works nicely with scrolling */}
            <div className="flex flex-col items-center justify-start gap-8 min-h-min pb-10">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 + 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={`font-display text-2xl tracking-[0.2em] uppercase transition-colors duration-300 ${
                      location.pathname === link.path
                        ? "text-[#FCECC7]"
                        : "text-cream/60 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Mobile Footer Area */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col gap-6 mt-auto border-t border-white/10 pt-8 shrink-0"
            >
              <a href="tel:+919666504111" className="flex items-center justify-center gap-2 text-cream/70 font-body">
                <Phone className="w-4 h-4 text-gold" />
                +91 96665 04111
              </a>
              
              <Link to="/contact" className="w-full">
                <Button variant="gold" size="lg" className="w-full text-lg">
                  Book Your Stay
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
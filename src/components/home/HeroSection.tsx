import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import heroImage from "@/assets/hero-hotel.jpg";

const HeroSection = () => {
  const [isMobile, setIsMobile] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax effect for background
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section className="relative h-screen min-h-[100vh] flex items-center overflow-hidden">
      {/* Animated Background with Parallax */}
      <motion.div 
        style={{ y: isMobile ? 0 : y }}
        className="absolute inset-0"
      >
        <img
          src={heroImage}
          alt="Svayam Hotel Lobby"
          className="w-full h-full object-cover scale-110"
        />
        {/* Gradient Overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30" />
      </motion.div>

      {/* Animated particles/texture overlay */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(253,177,0,0.1),transparent_50%)]" />

      {/* Content Container with proper mobile spacing */}
      <motion.div 
        style={{ opacity }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20 md:pt-24 lg:pt-0"
      >
        <div className="max-w-4xl mx-auto md:mx-0">
          {/* Star Rating with animation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex flex-wrap items-center gap-2 mb-4 md:mb-6"
          >
            <div className="flex items-center gap-1">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Star className="w-4 h-4 md:w-5 md:h-5 fill-[#FDB100] text-[#FDB100]" />
                </motion.div>
              ))}
            </div>
            <span className="text-white/80 font-body text-xs md:text-sm tracking-wider md:tracking-widest uppercase">
              Three-Star Luxury Hotel in Karimnagar
            </span>
          </motion.div>

          {/* Welcome Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white font-body text-xs md:text-sm tracking-[0.3em] md:tracking-[0.5em] uppercase mb-3 md:mb-4"
          >
            Welcome to
          </motion.p>

          {/* Main Title with stagger effect */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white mb-2 md:mb-4 tracking-wider leading-none"
          >
            SVAYAM
          </motion.h1>

          {/* Subtitle with elegant animation */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-white/90 font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl italic mb-6 md:mb-8"
          >
            Truly Yours
          </motion.p>

          {/* Description with better mobile line height */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-white/80 font-body text-sm sm:text-base md:text-lg max-w-2xl mb-8 md:mb-10 leading-relaxed md:leading-loose"
          >
            Experience a new standard of hospitality in Karimnagar. Svayam brings together 
            luxurious rooms, a grand banquet hall, and refined dining, thoughtfully designed 
            to make every guest feel completely at home. Inspired by togetherness, built with 
            passion, crafted around you —— JUST FOR YOU.
          </motion.p>

          {/* CTA Buttons with enhanced mobile layout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 md:gap-4"
          >
            {/* Book Your Stay Button */}
            <Link to="/contact">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <Button 
                className="bg-[#FDB100] text-black hover:bg-[#FDB100]/90 hover:shadow-lg hover:shadow-[#FDB100]/50 
                         px-6 md:px-8 py-5 md:py-6 text-base md:text-lg rounded-none tracking-widest uppercase 
                         w-full sm:min-w-[220px] md:min-w-[240px] font-semibold transition-all duration-300
                         border-2 border-[#FDB100] hover:border-[#FCECC7]"
              >
                Book Your Stay
              </Button>
            </motion.div>
            </Link>

            {/* Explore Hotel Button */}
            <Link to="/hotel" className="w-full sm:w-auto">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full"
              >
                <Button 
                  className="border-2 border-white/80 bg-transparent text-white hover:bg-white hover:text-black 
                           hover:border-white hover:shadow-lg hover:shadow-white/30
                           px-6 md:px-8 py-5 md:py-6 text-base md:text-lg rounded-none tracking-widest uppercase 
                           w-full sm:min-w-[220px] md:min-w-[240px] font-semibold transition-all duration-300
                           backdrop-blur-sm"
                >
                  Explore Hotel
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden md:flex"
      >
        <span className="text-white/60 font-body text-xs tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ 
            y: [0, 10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2,
            ease: "easeInOut"
          }}
        >
          <ChevronDown className="w-6 h-6 text-[#FDB100]" />
        </motion.div>
      </motion.div>

      {/* Decorative corner elements */}
      <div className="absolute top-20 md:top-24 right-4 md:right-8 w-16 h-16 md:w-20 md:h-20 border-t-2 border-r-2 border-[#FDB100]/30" />
      <div className="absolute bottom-6 md:bottom-8 left-4 md:left-8 w-16 h-16 md:w-20 md:h-20 border-b-2 border-l-2 border-[#FDB100]/30" />
    </section>
  );
};

export default HeroSection;
import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  tagline?: string;
  backgroundImage: string;
}

const PageHero = ({ title, subtitle, tagline, backgroundImage }: PageHeroProps) => {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-secondary/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {tagline && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gold font-body text-sm tracking-[0.4em] uppercase block mb-4"
            >
              {tagline}
            </motion.span>
          )}
          
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-cream mb-4">
            {title}
          </h1>
          
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-cream/70 font-body text-lg max-w-2xl mx-auto"
            >
              {subtitle}
            </motion.p>
          )}
          
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6 }}
            className="w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;

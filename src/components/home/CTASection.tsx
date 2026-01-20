import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";
import banquetImage from "@/assets/banquet-hall.jpg";

const CTASection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={banquetImage}
          alt="Banquet Hall"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-secondary/85" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
              Book Your Experience
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream mt-4 mb-6">
              Begin Your Royal Journey
            </h2>
            <p className="text-cream/70 font-body text-lg max-w-2xl mx-auto mb-10">
              Whether it's a luxurious stay, a grand celebration, or an exquisite 
              dining experience, let Svayam create memories that last a lifetime.
            </p>

            {/* Contact Options */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
              <a
                href="tel:+919999999999"
                className="flex items-center gap-3 text-cream/80 hover:text-gold transition-colors"
              >
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <span className="font-body">+91 99999 99999</span>
              </a>
              <a
                href="mailto:reservations@svayam.com"
                className="flex items-center gap-3 text-cream/80 hover:text-gold transition-colors"
              >
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <span className="font-body">reservations@svayam.com</span>
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="xl">
                Reserve Now
              </Button>
              <Button variant="hero-outline" size="xl">
                Request Callback
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

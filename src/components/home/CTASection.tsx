import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Users, Clock, Star } from "lucide-react";
import { useState } from "react";
import EnquiryForm from "../shared/EnquiryForm";

const CTASection = () => {
 



  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative Background Pattern (Optional) */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white/50 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
              Reservations & Enquiries
            </span>
            <Star className="w-4 h-4 text-gold fill-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-secondary mb-6">
            Begin Your Royal Journey
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-secondary/70 font-body text-lg max-w-2xl mx-auto leading-relaxed">
            Whether it is a grand wedding, a corporate event, or a relaxing stay, 
            tell us your needs and allow us to craft the perfect experience for you.
          </p>
        </motion.div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-7xl mx-auto">
          
          {/* Left Side - The Premium Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
       
<EnquiryForm />
          </motion.div>

          {/* Right Side - Map & Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Info Card */}
            <div className="bg-secondary text-cream p-10 border-t-4 border-gold shadow-xl">
              <h3 className="font-display text-3xl mb-8">Direct Contact</h3>
              
              <div className="space-y-6 font-body">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-gold mt-1" />
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-gold mb-1">Visit Us</span>
                    <p className="text-lg leading-snug">Svayam Hotels, Karimnagar,<br/>Telangana, India</p>
                  </div>
                </div>

                <div className="w-full h-px bg-white/10" />

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-gold mt-1" />
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-gold mb-1">Operating Hours</span>
                    <div className="flex justify-between gap-8 text-sm opacity-80">
                      <span>Mon - Sun</span>
                      <span>24 Hours Open</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Frame */}
            <div className="h-[400px] w-full border-4 border-white shadow-xl relative group">
              <div className="absolute inset-0 border border-secondary/10 pointer-events-none z-10" />
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.5678204320916!2d79.121726!3d18.4579217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bccd9815488c251%3A0x76b2bd098d859e0f!2sSvayam%20Hotels!5e0!3m2!1sen!2sin!4v1769615136017!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full   transition-all duration-700"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CTASection;
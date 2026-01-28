import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Award, Users, Calendar, MapPin } from "lucide-react";
import hotelExterior from "@/assets/hotel-exterior.jpg";

const stats = [
  { icon: Calendar, value: "2026", label: "Established" },
  { icon: Users, value: "5", label: "Visionaries" },
  { icon: MapPin, value: "Karimnagar", label: "Prime Location" },
  { icon: Award, value: "3★", label: "Premium Hotel" },
];


const AboutSection = () => {
  return (
    <section className="section-padding bg-secondary overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src={hotelExterior}
                alt="Svayam Hotel Exterior"
                className="w-full rounded-sm shadow-2xl"
              />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold/30 rounded-sm" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-gold to-gold-light rounded-sm opacity-20" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#FCECC7] font-body text-sm tracking-[0.3em] uppercase">
              About Svayam
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-cream mt-4 mb-6">
A Place Built on Togetherness
            </h2>
            <div className="w-20 h-px bg-gradient-to-r from-gold to-transparent mb-8" />
            
            <div className="space-y-4 text-cream/70 font-body leading-relaxed mb-8">
              <p>
              Svayam was born from a simple yet powerful idea — to create a space in Karimnagar where people can come together over great food, warm hospitality, and meaningful experiences.
              </p>
              <p>
              Founded by five childhood friends, each bringing unique expertise and a shared love for hospitality, Svayam represents passion, purpose, and authenticity.
              </p>
              <p>
               The name “Svayam”, inspired by spirituality and rooted in meaning, reflects our philosophy — this place is not ours, it is truly yours.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-6 h-6 text-[#FCECC7] mx-auto mb-2" />
                  <p className="font-display text-2xl text-cream">{stat.value}</p>
                  <p className="text-cream/50 font-body text-xs tracking-wider uppercase mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <Button variant="gold" size="lg">
              Discover Our Story
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

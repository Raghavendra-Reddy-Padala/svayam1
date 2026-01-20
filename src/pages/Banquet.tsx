import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Users, Music, Utensils, Camera, Flower2, Car, Mic, Sparkles } from "lucide-react";
import banquetImage from "@/assets/banquet-hall.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const eventTypes = [
  { title: "Weddings", description: "Create the wedding of your dreams in our magnificent ballroom" },
  { title: "Receptions", description: "Celebrate special occasions with grandeur and elegance" },
  { title: "Corporate Events", description: "Professional settings for conferences and meetings" },
  { title: "Social Gatherings", description: "Perfect venue for parties and celebrations" },
];

const services = [
  { icon: Utensils, title: "Catering", description: "Multi-cuisine menu crafted by expert chefs" },
  { icon: Flower2, title: "Décor", description: "Customized decorations for every theme" },
  { icon: Music, title: "Entertainment", description: "Sound system and DJ arrangements" },
  { icon: Camera, title: "Photography", description: "Professional photography services" },
  { icon: Car, title: "Valet Parking", description: "Complimentary valet for all guests" },
  { icon: Mic, title: "AV Equipment", description: "State-of-the-art audio-visual setup" },
];

const Banquet = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <PageHero
          title="Banquet Hall"
          tagline="Celebrations"
          subtitle="Where grand celebrations come to life with royal elegance"
          backgroundImage={banquetImage}
        />

        {/* Hall Overview */}
        <section className="section-padding bg-cream">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                  The Venue
                </span>
                <h2 className="font-display text-4xl md:text-5xl text-secondary mt-4 mb-6">
                  Grand Celebration Hall
                </h2>
                <div className="w-20 h-px bg-gradient-to-r from-gold to-transparent mb-6" />
                
                <div className="space-y-4 text-muted-foreground font-body leading-relaxed mb-8">
                  <p>
                    The Svayam Grand Banquet Hall is a masterpiece of design, featuring 
                    soaring ceilings adorned with crystal chandeliers, elegant décor, 
                    and an ambiance that transforms every event into an unforgettable 
                    experience.
                  </p>
                  <p>
                    With a capacity of up to 500 guests, our banquet hall is ideal for 
                    weddings, receptions, corporate events, and grand celebrations. 
                    Every detail, from the lighting to the acoustics, is designed to 
                    create magic.
                  </p>
                </div>

                {/* Capacity Info */}
                <div className="flex gap-8 mb-8">
                  <div className="text-center">
                    <Users className="w-8 h-8 text-gold mx-auto mb-2" />
                    <p className="font-display text-2xl text-secondary">500+</p>
                    <p className="text-muted-foreground font-body text-sm">Guests</p>
                  </div>
                  <div className="text-center">
                    <Sparkles className="w-8 h-8 text-gold mx-auto mb-2" />
                    <p className="font-display text-2xl text-secondary">10,000</p>
                    <p className="text-muted-foreground font-body text-sm">Sq Ft</p>
                  </div>
                </div>

                <Button variant="gold" size="lg">
                  Inquire Now
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src={gallery2}
                  alt="Wedding Setup"
                  className="w-full rounded-sm shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-gold/30 rounded-sm -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Event Types */}
        <section className="section-padding bg-secondary">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                Perfect For
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-cream mt-4 mb-6">
                Every Celebration
              </h2>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {eventTypes.map((event, index) => (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 border border-cream/10 rounded-sm hover:border-gold/30 transition-colors"
                >
                  <h3 className="font-display text-xl text-gold mb-3">
                    {event.title}
                  </h3>
                  <p className="text-cream/60 font-body text-sm">
                    {event.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section-padding bg-cream">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                Our Services
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-secondary mt-4 mb-6">
                Complete Event Solutions
              </h2>
              <div className="divider-gold mb-6" />
              <p className="text-muted-foreground font-body">
                From planning to execution, our dedicated team ensures every detail 
                is perfect for your special day.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4 p-6 bg-card rounded-sm shadow-card"
                >
                  <div className="w-12 h-12 shrink-0 rounded-full bg-gold/10 flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-secondary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground font-body text-sm">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Preview */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-6">
            <h3 className="font-display text-2xl text-cream text-center mb-8">
              Past Celebrations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[gallery2, gallery5, gallery6].map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="overflow-hidden rounded-sm"
                >
                  <img
                    src={img}
                    alt={`Event ${index + 1}`}
                    className="w-full aspect-video object-cover hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Banquet;

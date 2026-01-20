import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Wifi, Car, Shield, Coffee, Utensils, Clock, Sparkles, Users } from "lucide-react";
import hotelExterior from "@/assets/hotel-exterior.jpg";
import heroImage from "@/assets/hero-hotel.jpg";
import gallery1 from "@/assets/gallery-1.jpg";

const amenities = [
  { icon: Wifi, title: "High-Speed WiFi", description: "Complimentary internet throughout the property" },
  { icon: Car, title: "Valet Parking", description: "Secure parking with 24/7 valet service" },
  { icon: Shield, title: "24/7 Security", description: "Round-the-clock security for your peace of mind" },
  { icon: Coffee, title: "Room Service", description: "In-room dining available 24 hours" },
  { icon: Utensils, title: "Fine Dining", description: "Award-winning restaurant on premises" },
  { icon: Clock, title: "Concierge", description: "Personal concierge for all your needs" },
  { icon: Sparkles, title: "Housekeeping", description: "Twice daily housekeeping service" },
  { icon: Users, title: "Event Spaces", description: "Multiple venues for celebrations" },
];

const Hotel = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <PageHero
          title="Our Hotel"
          tagline="Welcome to Svayam"
          subtitle="A sanctuary of luxury and comfort, where every detail is crafted to perfection"
          backgroundImage={hotelExterior}
        />

        {/* About Hotel Section */}
        <section className="section-padding bg-cream">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                  Our Story
                </span>
                <h2 className="font-display text-4xl md:text-5xl text-secondary mt-4 mb-6">
                  Where Tradition Meets Luxury
                </h2>
                <div className="w-20 h-px bg-gradient-to-r from-gold to-transparent mb-6" />
                
                <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                  <p>
                    Svayam Hotel stands as a beacon of hospitality excellence in the heart 
                    of the city. Established with a vision to offer guests an experience 
                    that transcends ordinary accommodation, we have been serving discerning 
                    travelers for over two decades.
                  </p>
                  <p>
                    Our three-star property combines the grandeur of royal heritage with 
                    modern amenities, creating a unique blend of comfort and sophistication. 
                    From the moment you step through our doors, you're enveloped in an 
                    atmosphere of warmth and elegance.
                  </p>
                  <p>
                    Whether you're visiting for business, leisure, or a special celebration, 
                    Svayam promises an experience that is "Truly Yours" — personalized, 
                    memorable, and exceptional in every way.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src={heroImage}
                  alt="Hotel Lobby"
                  className="w-full rounded-sm shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 w-48 h-48 border-2 border-gold/30 rounded-sm -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Amenities Section */}
        <section className="section-padding bg-secondary">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                Amenities
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-cream mt-4 mb-6">
                Premium Facilities
              </h2>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
              <p className="text-cream/70 font-body">
                Every amenity at Svayam is designed to enhance your stay and ensure 
                maximum comfort.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {amenities.map((amenity, index) => (
                <motion.div
                  key={amenity.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full border border-gold/30 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <amenity.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-display text-lg text-cream mb-2">
                    {amenity.title}
                  </h3>
                  <p className="text-cream/60 font-body text-sm">
                    {amenity.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-cream">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="font-display text-4xl text-secondary mb-6">
                Ready to Experience Svayam?
              </h2>
              <p className="text-muted-foreground font-body max-w-xl mx-auto mb-8">
                Book your stay today and discover the royal hospitality that has 
                made Svayam a preferred choice for thousands of guests.
              </p>
              <Button variant="gold" size="lg">
                Book Your Stay
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Hotel;

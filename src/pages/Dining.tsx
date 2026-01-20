import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Clock, Phone, Star, Leaf, ChefHat, Wine } from "lucide-react";
import restaurantImage from "@/assets/restaurant.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const menuHighlights = [
  {
    category: "Appetizers",
    items: [
      { name: "Paneer Tikka", description: "Marinated cottage cheese grilled to perfection", price: "₹350" },
      { name: "Tandoori Prawns", description: "Succulent prawns with aromatic spices", price: "₹550" },
      { name: "Murgh Malai Kebab", description: "Creamy chicken kebabs with mint chutney", price: "₹450" },
    ],
  },
  {
    category: "Main Course",
    items: [
      { name: "Dal Makhani", description: "Slow-cooked black lentils in creamy gravy", price: "₹380" },
      { name: "Butter Chicken", description: "Classic chicken in rich tomato cream sauce", price: "₹480" },
      { name: "Lamb Rogan Josh", description: "Aromatic lamb curry from Kashmir", price: "₹580" },
    ],
  },
  {
    category: "Specialties",
    items: [
      { name: "Dum Biryani", description: "Layered basmati rice with your choice of protein", price: "₹450" },
      { name: "Thali Svayam", description: "Complete meal with assorted dishes", price: "₹650" },
      { name: "Tandoori Platter", description: "Assortment of grilled delicacies", price: "₹850" },
    ],
  },
];

const features = [
  { icon: ChefHat, title: "Expert Chefs", description: "Culinary masters with decades of experience" },
  { icon: Leaf, title: "Fresh Ingredients", description: "Locally sourced, premium quality produce" },
  { icon: Wine, title: "Fine Beverages", description: "Curated selection of wines and spirits" },
];

const Dining = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <PageHero
          title="Fine Dining"
          tagline="Culinary Excellence"
          subtitle="Savor exquisite cuisines crafted with passion and tradition"
          backgroundImage={restaurantImage}
        />

        {/* Restaurant Overview */}
        <section className="section-padding bg-cream">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                  The Restaurant
                </span>
                <h2 className="font-display text-4xl md:text-5xl text-secondary mt-4 mb-6">
                  Rasoi Svayam
                </h2>
                <div className="w-20 h-px bg-gradient-to-r from-gold to-transparent mb-6" />
                
                <div className="space-y-4 text-muted-foreground font-body leading-relaxed mb-8">
                  <p>
                    Rasoi Svayam, our signature restaurant, offers a culinary journey 
                    that celebrates the rich heritage of Indian cuisine while embracing 
                    contemporary influences. Our master chefs bring decades of experience 
                    and passion to every dish.
                  </p>
                  <p>
                    From aromatic biryanis to succulent kebabs, from rich curries to 
                    delicate desserts — every creation is a testament to our commitment 
                    to culinary excellence. We source the finest ingredients and use 
                    traditional cooking techniques to create authentic flavors.
                  </p>
                </div>

                {/* Restaurant Info */}
                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-5 h-5 text-gold" />
                    <span className="font-body text-sm">7:00 AM - 11:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-5 h-5 text-gold" />
                    <span className="font-body text-sm">+91 99999 99999</span>
                  </div>
                </div>

                <Button variant="gold" size="lg">
                  Reserve a Table
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src={gallery3}
                  alt="Indian Cuisine"
                  className="w-full rounded-sm shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 w-48 h-48 border-2 border-gold/30 rounded-sm -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <feature.icon className="w-10 h-10 text-gold mx-auto mb-4" />
                  <h3 className="font-display text-xl text-cream mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-cream/60 font-body text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Menu Highlights */}
        <section className="section-padding bg-cream">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                Our Menu
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-secondary mt-4 mb-6">
                Signature Dishes
              </h2>
              <div className="divider-gold mb-6" />
              <p className="text-muted-foreground font-body">
                A glimpse of our most beloved creations
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {menuHighlights.map((section, index) => (
                <motion.div
                  key={section.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card p-6 rounded-sm shadow-card"
                >
                  <h3 className="font-display text-xl text-gold text-center mb-6">
                    {section.category}
                  </h3>
                  <div className="space-y-6">
                    {section.items.map((item) => (
                      <div key={item.name} className="border-b border-border pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-display text-secondary">{item.name}</h4>
                          <span className="text-gold font-body font-medium">{item.price}</span>
                        </div>
                        <p className="text-muted-foreground font-body text-sm">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <p className="text-muted-foreground font-body mb-4">
                View our complete menu for more delicious options
              </p>
              <Button variant="royal-outline" size="lg">
                Download Full Menu
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Dining;

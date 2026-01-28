import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Bed, Utensils, PartyPopper } from "lucide-react";
import hotelRoomImage from "@/assets/hotel-room.jpg";
import banquetImage from "@/assets/banquet-hall.jpg";
import restaurantImage from "@/assets/restaurant.jpg";

const services = [
  {
    icon: Bed,
    title: "Luxurious Rooms",
    description: "Elegantly appointed rooms and suites designed for comfort and sophistication. Experience royal comfort with modern amenities.",
    image: hotelRoomImage,
    link: "/rooms",
  },
  {
    icon: PartyPopper,
    title: "Grand Banquet Hall",
    description: "Magnificent venue for weddings, celebrations, and corporate events. Create unforgettable memories in our royal setting.",
    image: banquetImage,
    link: "/banquet",
  },
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "Savor exquisite cuisines prepared by master chefs. From traditional delicacies to global flavors, indulge in culinary excellence.",
    image: restaurantImage,
    link: "/dining",
  },
];

const ServicesSection = () => {
  return (
    <section className="section-padding bg-[cream]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[#FCECC7] font-body text-sm tracking-[0.3em] uppercase">
            Our Services
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-secondary mt-4 mb-6">
            Royal Experiences Await
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-muted-foreground font-body">
            Discover the three pillars of Svayam hospitality — each crafted to 
            deliver unparalleled luxury and create lasting memories.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <Link to={service.link} className="block">
                <div className="relative overflow-hidden rounded-sm mb-6">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent" />
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-6 right-6 w-14 h-14 bg-gold rounded-full flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-secondary" />
                  </div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-2xl text-cream mb-2">
                      {service.title}
                    </h3>
                    <p className="text-cream/70 font-body text-sm line-clamp-2 mb-4">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[#FCECC7] font-body text-sm tracking-wider uppercase group-hover:gap-3 transition-all">
                      Explore
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

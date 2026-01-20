import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-hotel.jpg";
import banquetImage from "@/assets/banquet-hall.jpg";
import hotelRoomImage from "@/assets/hotel-room.jpg";
import restaurantImage from "@/assets/restaurant.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";

const galleryImages = [
  { src: heroImage, alt: "Hotel Lobby", category: "Hotel" },
  { src: banquetImage, alt: "Banquet Hall", category: "Events" },
  { src: hotelRoomImage, alt: "Luxury Room", category: "Rooms" },
  { src: restaurantImage, alt: "Fine Dining", category: "Dining" },
  { src: gallery1, alt: "Suite", category: "Rooms" },
  { src: gallery2, alt: "Wedding", category: "Events" },
];

const GalleryPreview = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
            Gallery
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-cream mt-4 mb-6">
            Glimpses of Grandeur
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-cream/70 font-body">
            Explore the beauty and elegance that awaits you at Svayam.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-sm group cursor-pointer ${
                index === 0 || index === 3 ? "md:row-span-2" : ""
              }`}
            >
              <div className={`${index === 0 || index === 3 ? "aspect-[3/4]" : "aspect-square"} overflow-hidden`}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-gold font-body text-xs tracking-wider uppercase">
                  {image.category}
                </span>
                <p className="text-cream font-display text-lg">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link to="/gallery">
            <Button variant="royal-outline" size="lg">
              View Full Gallery
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default GalleryPreview;

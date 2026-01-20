import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import heroImage from "@/assets/hero-hotel.jpg";
import banquetImage from "@/assets/banquet-hall.jpg";
import hotelRoomImage from "@/assets/hotel-room.jpg";
import restaurantImage from "@/assets/restaurant.jpg";
import hotelExterior from "@/assets/hotel-exterior.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const categories = ["All", "Hotel", "Rooms", "Banquet", "Dining", "Events"];

const galleryImages = [
  { src: heroImage, alt: "Grand Lobby", category: "Hotel" },
  { src: hotelExterior, alt: "Hotel Exterior", category: "Hotel" },
  { src: hotelRoomImage, alt: "Deluxe Room", category: "Rooms" },
  { src: gallery1, alt: "Premium Suite", category: "Rooms" },
  { src: gallery4, alt: "Bathroom", category: "Rooms" },
  { src: banquetImage, alt: "Banquet Hall", category: "Banquet" },
  { src: gallery2, alt: "Wedding Setup", category: "Events" },
  { src: gallery5, alt: "Corporate Event", category: "Events" },
  { src: gallery6, alt: "Social Gathering", category: "Events" },
  { src: restaurantImage, alt: "Restaurant Ambiance", category: "Dining" },
  { src: gallery3, alt: "Indian Cuisine", category: "Dining" },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <PageHero
          title="Gallery"
          tagline="Visual Journey"
          subtitle="Explore the beauty and elegance of Svayam through our lens"
          backgroundImage={banquetImage}
        />

        {/* Gallery Section */}
        <section className="section-padding bg-cream">
          <div className="container mx-auto px-6">
            {/* Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-4 mb-12"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 font-body text-sm tracking-wider uppercase transition-all rounded-sm ${
                    activeCategory === category
                      ? "bg-gold text-secondary"
                      : "bg-secondary/5 text-secondary hover:bg-secondary/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>

            {/* Gallery Grid */}
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredImages.map((image, index) => (
                  <motion.div
                    key={image.alt}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => setSelectedImage(image.src)}
                    className="relative group cursor-pointer overflow-hidden rounded-sm aspect-[4/3]"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-gold font-body text-xs tracking-wider uppercase">
                        {image.category}
                      </span>
                      <p className="text-cream font-display text-lg">{image.alt}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 bg-secondary/95 flex items-center justify-center p-4"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center text-cream hover:bg-cream/10 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <motion.img
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                src={selectedImage}
                alt="Gallery Image"
                className="max-w-full max-h-[85vh] object-contain rounded-sm"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;

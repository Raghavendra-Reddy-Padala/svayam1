import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Wifi, Tv, Wind, Coffee, Bath, Users, Maximize, ShieldCheck, Calendar } from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const roomTypes = [
  {
    name: "Standard Room",
    description:
      "A smartly designed room ideal for short stays and business travelers. Minimal yet elegant interiors, soothing tones, and essential amenities ensure a comfortable and restful experience.",
    size: "Approx. 200–220 sq ft",
    occupancy: "2 Adults",
    price: "₹4,500",
    image: hotelRoom,
    amenities: [
      "Queen / King Bed",
      "Air Conditioning",
      "Smart TV",
      "Work Desk",
      "High-Speed Wi-Fi",
      "Tea & Coffee Setup",
      "Premium Toiletries",
    ],
  },
  {
    name: "Deluxe Room",
    description:
      "More space, refined interiors, and enhanced comfort. The Deluxe Room is perfect for guests who appreciate elegance with added functionality, making it suitable for longer stays.",
    size: "Approx. 250–270 sq ft",
    occupancy: "2 Adults",
    price: "₹5,500",
    image: gallery1,
    amenities: [
      "Spacious Layout",
      "King Bed",
      "Air Conditioning",
      "Smart TV",
      "Dedicated Work Desk",
      "City View (select rooms)",
      "High-Speed Wi-Fi",
    ],
  },
  {
    name: "Suite Room",
    description:
      "A premium stay experience with approximately 300 sq. ft. of thoughtfully planned space. Designed for guests who value privacy, comfort, and a more indulgent stay without compromise.",
    size: "300 sq ft",
    occupancy: "2 Adults + 1 Child",
    price: "₹6,500",
    image: gallery4,
    amenities: [
      "300 sq ft Spacious Layout",
      "King Bed",
      "Separate Seating Area",
      "Enhanced Privacy & Sound Comfort",
      "Air Conditioning",
      "Smart TV",
      "Tea & Coffee Setup",
      "Premium Toiletries",
    ],
  },
];


const standardAmenities = [
  { icon: Wifi, label: "High-Speed Wi-Fi" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Tv, label: "Smart TV" },
  { icon: Coffee, label: "Tea & Coffee Maker" },
  { icon: Bath, label: "Premium Toiletries" },
  { icon: Users, label: "24/7 Room Service" },
  { icon: Calendar, label: "Daily Housekeeping" },
  { icon: ShieldCheck, label: "Secure & Peaceful Environment" },
];


const Rooms = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <PageHero
          title="Rooms & Suites"
          tagline="Accommodation"
          subtitle="Comfort, privacy, and elegance — thoughtfully designed for modern living."
          backgroundImage={hotelRoom}
        />

        {/* Rooms Listing */}
        <section className="section-padding bg-cream">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                Choose Your Room
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-secondary mt-4 mb-6">
                Luxurious Accommodations
              </h2>
              <div className="divider-gold mb-6" />
              <p className="text-muted-foreground font-body">
               At Svayam, every room is crafted with one promise — your comfort comes first.
 From calming interiors to functional layouts, our rooms offer a perfect balance of luxury, privacy, and convenience for business and leisure travelers alike.
Whether you’re staying for a night or a few days, there’s a space that feels just right — Truly Yours.

              </p>
            </motion.div>

            {/* Room Cards */}
            <div className="space-y-16">
              {roomTypes.map((room, index) => (
                <motion.div
                  key={room.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="relative overflow-hidden rounded-sm group">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 right-4 bg-gold text-secondary font-display text-xl px-4 py-2 rounded-sm">
                        {room.price}
                        <span className="text-sm font-body">/night</span>
                      </div>
                    </div>
                  </div>

                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <h3 className="font-display text-3xl text-secondary mb-4">
                      {room.name}
                    </h3>
                    <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                      {room.description}
                    </p>

                    {/* Room Details */}
                    <div className="flex flex-wrap gap-6 mb-6">
                      <div className="flex items-center gap-2">
                        <Maximize className="w-5 h-5 text-gold" />
                        <span className="text-muted-foreground font-body text-sm">{room.size}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-gold" />
                        <span className="text-muted-foreground font-body text-sm">{room.occupancy}</span>
                      </div>
                    </div>

                    {/* Amenities */}
                    <div className="flex flex-wrap gap-3 mb-8">
                      {room.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="px-4 py-2 bg-secondary/5 text-secondary font-body text-sm rounded-sm"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <Button variant="gold" size="lg">
                      Book This Room
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Standard Amenities */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-6">
            <h3 className="font-display text-2xl text-cream text-center mb-8">
              All Rooms Include
            </h3>
            <div className="flex flex-wrap justify-center gap-8">
              {standardAmenities.map((amenity) => (
                <div key={amenity.label} className="flex items-center gap-3 text-cream/80">
                  <amenity.icon className="w-5 h-5 text-gold" />
                  <span className="font-body text-sm">{amenity.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Rooms;

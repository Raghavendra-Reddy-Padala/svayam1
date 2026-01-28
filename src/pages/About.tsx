import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Users, Star, Heart, MapPin, Target } from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg"; // Reusing this for hero background

// Partner Data for clean looping
const partners = [
  {
    name: "Madlapelly Saikrishna",
    role: "Hospitality Entrepreneur",
    desc: "Over a decade of experience in the hospitality industry, successfully building and managing brands in Hyderabad.",
  },
  {
    name: "Busa Sai Shravan",
    role: "Operations Expert",
    desc: "A seasoned entrepreneur with strong operational expertise in hospitality management and brand execution.",
  },
  {
    name: "Annindla Uttej",
    role: "Design & Interiors",
    desc: "Founder of a successful interiors firm, bringing design sensibility, spatial planning, and aesthetic excellence.",
  },
  {
    name: "Chekurthi Surender",
    role: "International Hotelier",
    desc: "Hands-on experience in global hotel operations, culinary management, and guest experience abroad.",
  },
  {
    name: "Sajjanapu Sai Kumar",
    role: "Brand Strategist",
    desc: "Visionary entrepreneur with deep expertise in trademarks, branding, and strategic business growth.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div>
        {/* 1. HERO SECTION */}
        <PageHero
          title="About Svayam"
          tagline="Truly Yours"
          subtitle="A story of friendship, vision, and the art of belonging."
          backgroundImage={hotelRoom}
        />

        {/* 2. INTRODUCTION */}
        <section className="section-padding container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
              Our Philosophy
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-secondary mt-4 mb-8">
              A Place That Belongs to You
            </h2>
            <div className="w-24 h-1 bg-gold mx-auto mb-8" />
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">
              Svayam is more than a hotel — it is an experience shaped around people.
              Located in the heart of <span className="text-secondary font-medium">Karimnagar</span>, 
              Svayam is a modern three-star luxury hotel created to offer comfort, warmth, 
              and refined hospitality under one roof.
            </p>
            <p className="text-secondary font-display text-2xl italic">
              "This place is not ours — it is yours."
            </p>
          </motion.div>
        </section>

        {/* 3. ORIGIN & MEANING (Split Grid) */}
        <section className="bg-white py-20">
          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Our Beginning */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-6 h-6 text-gold" />
                <h3 className="font-display text-3xl text-secondary">Our Beginning</h3>
              </div>
              <p className="text-muted-foreground font-body leading-relaxed">
                Svayam was born from friendship, vision, and a deep connection to Karimnagar. 
                Five childhood friends — each a visionary entrepreneur in their own field — 
                came together with a shared goal: to build a hospitality space that feels 
                premium yet personal.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed border-l-4 border-gold pl-4 italic">
                What started as a casual conversation turned into a collective dream — 
                to create a hotel that the city could truly call its own.
              </p>
            </motion.div>

            {/* Right: The Meaning */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-6 h-6 text-gold" />
                <h3 className="font-display text-3xl text-secondary">Why "Svayam"?</h3>
              </div>
              <p className="text-muted-foreground font-body leading-relaxed">
                The name Svayam draws inspiration from spirituality and self-existence. 
                Inspired by the <strong>Sri Svayambhu Vinayaka Temple</strong> near Karimnagar, 
                the word Svayambhu has evolved into Svayam .
              </p>
              <div className="bg-secondary/5 p-6 rounded-sm">
                <p className="text-secondary font-body font-medium">
                  It reflects our core belief: This place does not belong to us — 
                  it belongs to our guests.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. THE TEAM (Cards) */}
        <section className="section-padding bg-secondary text-cream">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                Leadership
              </span>
              <h2 className="font-display text-4xl text-white mt-4">
                The Visionaries Behind Svayam
              </h2>
              <p className="text-cream/70 mt-4 max-w-2xl mx-auto font-body">
                Five partners, unique strengths, one shared vision. Combining expertise 
                to bring a 7-star mindset to every service.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {partners.map((partner, index) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 border border-white/10 p-8 rounded-sm hover:border-gold/50 transition-colors duration-300 group"
                >
                  <div className="mb-4">
                    <Star className="w-8 h-8 text-gold opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="font-display text-xl text-white mb-2 tracking-wide">
                    {partner.name}
                  </h4>
                  <p className="text-gold text-sm uppercase tracking-wider mb-4 font-body">
                    {partner.role}
                  </p>
                  <p className="text-cream/70 text-sm font-body leading-relaxed">
                    {partner.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. VISION & PROMISE */}
        <section className="py-20 bg-cream">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Vision Text */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                   <Target className="w-6 h-6 text-gold" />
                   <span className="text-secondary font-body font-bold tracking-widest uppercase">Our Vision</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-secondary mb-6 leading-tight">
                  Elegance with Warmth,<br/> Luxury with Authenticity.
                </h3>
                <p className="text-muted-foreground font-body text-lg mb-6">
                  Svayam was created to bring a premium, thoughtfully designed hospitality 
                  experience to Karimnagar. From well-crafted rooms to attentive service, 
                  everything is designed with intention.
                </p>
              </motion.div>

              {/* Promise Box */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-10 shadow-lg border-t-4 border-gold relative"
              >
                <div className="absolute -top-5 left-10 bg-gold text-secondary px-4 py-1 text-sm font-bold tracking-widest uppercase">
                  Our Promise
                </div>
                <ul className="space-y-6">
                  {[
                    "Warmth over formality",
                    "Comfort over compromise",
                    "Experiences designed around you"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4">
                      <Heart className="w-5 h-5 text-gold fill-gold/20" />
                      <span className="font-display text-xl text-secondary">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                   <p className="font-body text-muted-foreground italic">
                     "Svayam is not just where you stay — it’s where you belong."
                   </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default About;
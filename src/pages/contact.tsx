import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg"; // Reusing hero image
import EnquiryForm from "@/components/shared/EnquiryForm";

const Contact = () => {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        {/* 1. HERO SECTION */}
        <PageHero
          title="Contact Us"
          tagline="Get in Touch"
          subtitle="We are here to assist you. Reach out for bookings, inquiries, or just to say hello."
          backgroundImage={hotelRoom}
        />

        {/* 2. CONTACT CONTENT */}
        <section className="section-padding container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left Column: Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                  Information
                </span>
                <h2 className="font-display text-4xl text-secondary mt-4 mb-6">
                  Connect With Us
                </h2>
                <p className="text-muted-foreground font-body leading-relaxed">
                  Whether you are planning a stay, hosting an event, or have a query, 
                  our team is dedicated to providing you with a seamless experience.
                </p>
              </div>

              <div className="space-y-8">
                {/* Phone */}
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-secondary/5 group-hover:bg-gold/10 flex items-center justify-center rounded-sm transition-colors duration-300">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-secondary mb-1">Phone</h4>
                    <p className="text-muted-foreground font-body text-sm mb-1">24/7 Support</p>
                    <a href="tel:+919666504111" className="text-secondary font-bold hover:text-gold transition-colors">
                      +91 96665 04111
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-secondary/5 group-hover:bg-gold/10 flex items-center justify-center rounded-sm transition-colors duration-300">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-secondary mb-1">Email</h4>
                    <p className="text-muted-foreground font-body text-sm mb-1">For Inquiries</p>
                    <a href="mailto:svayamdigimedia@gmail.com" className="text-secondary font-bold hover:text-gold transition-colors">
                      svayamdigimedia@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-secondary/5 group-hover:bg-gold/10 flex items-center justify-center rounded-sm transition-colors duration-300">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-secondary mb-1">Location</h4>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xs">
                      Karimnagar, Telangana<br />
                      India
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Message Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
<EnquiryForm />              
            </motion.div>
          </div>
        </section>

        {/* 3. MAP SECTION */}
        <section className="h-[450px] w-full bg-gray-200">
           <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.5678204320916!2d79.121726!3d18.4579217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bccd9815488c251%3A0x76b2bd098d859e0f!2sSvayam%20Hotels!5e0!3m2!1sen!2sin!4v1769615136017!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                title="Google Map"
              />
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default Contact;
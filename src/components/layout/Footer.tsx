import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-cream">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-3xl tracking-[0.3em] text-gold">SVAYAM</h3>
              <p className="text-xs tracking-[0.4em] font-body uppercase text-cream/60 mt-1">
                Truly Yours
              </p>
            </div>
            <p className="text-cream/70 font-body text-sm leading-relaxed">
              Experience the epitome of royal hospitality at Svayam. Where tradition meets luxury, 
              and every moment becomes a cherished memory.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-display text-lg text-gold">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "Hotel", path: "/hotel" },
                { name: "Rooms", path: "/rooms" },
                { name: "Banquet Hall", path: "/banquet" },
                { name: "Dining", path: "/dining" },
                { name: "Gallery", path: "/gallery" },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className="text-cream/70 hover:text-gold transition-colors font-body text-sm tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="font-display text-lg text-gold">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-cream/70 font-body text-sm">
                  123 Royal Avenue, City Center,<br />
                  New Delhi - 110001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <a href="tel:+919999999999" className="text-cream/70 hover:text-gold transition-colors font-body text-sm">
                  +91 99999 99999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <a href="mailto:info@svayam.com" className="text-cream/70 hover:text-gold transition-colors font-body text-sm">
                  info@svayam.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-cream/70 font-body text-sm">
                  24/7 Front Desk<br />
                  Restaurant: 7 AM - 11 PM
                </span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="font-display text-lg text-gold">Our Services</h4>
            <ul className="space-y-3">
              {[
                "Luxury Accommodation",
                "Grand Banquet Hall",
                "Fine Dining Restaurant",
                "Wedding Planning",
                "Corporate Events",
                "Airport Transfer",
              ].map((service) => (
                <li key={service} className="text-cream/70 font-body text-sm tracking-wide">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/50 font-body text-sm">
            © 2026 Svayam Hotel. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-cream/50 hover:text-gold transition-colors font-body text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-cream/50 hover:text-gold transition-colors font-body text-sm">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

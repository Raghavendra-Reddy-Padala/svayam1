import { Link } from "react-router-dom";
import { Twitter, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary pt-16 pb-8">
      <div className="container mx-auto px-6">
        
        {/* --- Main Content --- */}
        {/* Desktop: Row (Left Logo, Center Links, Right Icons) */}
        {/* Mobile: Column (Stacked nicely with gap) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-0">
          
          {/* 1. Logo Section */}
          <div className="text-center md:text-left">
            <h3 className="font-display text-4xl tracking-widest text-white uppercase">
              Svayam
            </h3>
            <p className="text-[10px] tracking-[0.5em] font-body uppercase text-cream/60 mt-2">
              Truly Yours
            </p>
          </div>

          {/* 2. Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-8 md:gap-12">
            {[
              { name: "Our Story", path: "/about" },
              { name: "Rooms", path: "/rooms" },
              { name: "Dining", path: "/dining" },
              { name: "Contact", path: "/contact" },
            ].map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-white hover:text-gold transition-colors font-bold text-sm tracking-widest uppercase font-body"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* 3. Social Icons */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-white hover:text-gold transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-white hover:text-gold transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* --- Divider --- */}
        <div className="w-full h-px bg-white/10 my-12" />

        {/* --- Bottom Footer --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-cream/40 font-body text-xs tracking-wide">
            © 2026 Svayam Hotel. All Rights Reserved.
          </p>
          
          <div className="flex gap-8">
            {["Privacy", "Terms", "Sitemap"].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-cream/40 hover:text-gold transition-colors font-body text-xs tracking-wide"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
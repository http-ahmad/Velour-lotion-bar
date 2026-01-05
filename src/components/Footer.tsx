import { Link } from "react-router-dom";
import { Leaf, Droplets, Recycle, Heart, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import velourLogo from "@/assets/velour-logo.png";

const footerLinks = {
  product: [
    { name: "Science", path: "/science" },
    { name: "Ingredients", path: "/ingredients" },
    { name: "Manufacturing", path: "/manufacturing" },
  ],
  company: [
    { name: "About Us", path: "/contact" },
    { name: "Sustainability", path: "/sustainability" },
    { name: "FAQ", path: "/faq" },
  ],
  resources: [
    { name: "Economics", path: "/economics" },
    { name: "Contact", path: "/contact" },
  ],
};

export const Footer = () => {
  return (
    <footer className="relative bg-secondary/30 border-t border-border/50 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-soft/30 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl translate-y-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3 group">
              <motion.div 
                className="w-14 h-14 rounded-full overflow-hidden shadow-md"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <img 
                  src={velourLogo} 
                  alt="Velour Lotion Bar" 
                  className="h-full w-full object-cover"
                  loading="lazy"
                  width={56}
                  height={56}
                />
              </motion.div>
              <div>
                <span className="font-display text-2xl font-semibold text-foreground">
                  Velour
                </span>
                <span className="block text-xs text-muted-foreground">
                  Premium Lotion Bar
                </span>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              The future of sustainable skincare. An industrial-grade, anhydrous lotion bar engineered for peak stability and zero-waste luxury.
            </p>
            
            {/* Sustainability badges */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Leaf, label: "Natural" },
                { icon: Droplets, label: "Waterless" },
                { icon: Recycle, label: "Eco-Friendly" },
              ].map((badge) => (
                <div 
                  key={badge.label}
                  className="flex items-center gap-1.5 bg-accent/50 rounded-full px-3 py-1.5 text-xs text-accent-foreground"
                >
                  <badge.icon className="w-3.5 h-3.5" />
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-lg font-semibold text-foreground mb-5">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map(item => (
                <li key={item.name}>
                  <Link 
                    to={item.path} 
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm flex items-center gap-1 group"
                  >
                    {item.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-lg font-semibold text-foreground mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map(item => (
                <li key={item.name}>
                  <Link 
                    to={item.path} 
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm flex items-center gap-1 group"
                  >
                    {item.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Specs */}
          <div className="lg:col-span-4">
            <h4 className="font-display text-lg font-semibold text-foreground mb-5">
              Technical Specifications
            </h4>
            <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-5 border border-border/50 space-y-4">
              {[
                { label: "Melting Point", value: "37°C", sublabel: "Body Temperature" },
                { label: "Shelf Life", value: "24 Months", sublabel: "Preservative-Free" },
                { label: "Unit Cost", value: "PKR 25", sublabel: "Industrial Scale" },
              ].map((spec) => (
                <div key={spec.label} className="flex justify-between items-center">
                  <div>
                    <span className="text-sm text-muted-foreground">{spec.label}</span>
                    <span className="block text-xs text-muted-foreground/70">{spec.sublabel}</span>
                  </div>
                  <span className="font-display text-lg font-semibold text-foreground">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/50 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2026 Velour Lotion Bar Project. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            Made with <Heart className="w-4 h-4 text-primary fill-primary" /> in Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
};
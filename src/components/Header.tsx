import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu, X, ChevronDown, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import velourLogo from "@/assets/velour-logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const mainNavItems = [
  { name: "Home", path: "/" },
  { name: "Science", path: "/science" },
  { name: "Manufacturing", path: "/manufacturing" },
  { name: "Economics", path: "/economics" },
];

const moreNavItems = [
  { name: "Ingredients", path: "/ingredients" },
  { name: "Sustainability", path: "/sustainability" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

export const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const allNavItems = [...mainNavItems, ...moreNavItems];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-sm" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-18 lg:h-22">
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div 
              className="relative h-12 w-12 lg:h-14 lg:w-14 rounded-full overflow-hidden shadow-md group-hover:shadow-lg transition-shadow duration-500"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-medium/20 to-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img 
                src={velourLogo} 
                alt="Velour Lotion Bar" 
                className="h-full w-full object-cover"
                loading="eager"
                width={56}
                height={56}
              />
            </motion.div>
            <div className="hidden sm:block">
              <span className="font-display text-xl lg:text-2xl font-semibold text-foreground tracking-tight">
                Velour
              </span>
              <span className="block text-xs text-muted-foreground font-body -mt-0.5">
                Luxury Skincare
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {mainNavItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button
                  variant="nav"
                  size="sm"
                  className={`relative ${
                    location.pathname === item.path 
                      ? "text-primary font-semibold" 
                      : ""
                  }`}
                >
                  {item.name}
                  {location.pathname === item.path && (
                    <motion.div 
                      layoutId="activeNav"
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Button>
              </Link>
            ))}
            
            {/* More Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="nav"
                  size="sm"
                  className={`gap-1 ${
                    moreNavItems.some(item => item.path === location.pathname) 
                      ? "text-primary font-semibold" 
                      : ""
                  }`}
                >
                  More
                  <ChevronDown className="h-4 w-4 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                align="end" 
                className="w-52 bg-background/95 backdrop-blur-xl border-border/50 shadow-xl rounded-xl p-2"
              >
                {moreNavItems.map((item) => (
                  <DropdownMenuItem key={item.path} asChild>
                    <Link 
                      to={item.path}
                      className={`w-full cursor-pointer rounded-lg px-3 py-2.5 transition-colors ${
                        location.pathname === item.path 
                          ? "bg-accent text-accent-foreground font-medium" 
                          : "hover:bg-accent/50"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="ml-4 pl-4 border-l border-border/50">
              <Link to="/contact">
                <Button variant="hero" size="sm" className="gap-2">
                  <Sparkles className="w-4 h-4" />
                  Get Started
                </Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2.5 rounded-xl text-foreground hover:bg-accent/50 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden pb-6"
          >
            <div className="flex flex-col gap-1 bg-card/50 rounded-2xl p-4 border border-border/50">
              {allNavItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link to={item.path} onClick={() => setIsMenuOpen(false)}>
                    <Button
                      variant="nav"
                      className={`w-full justify-start text-base ${
                        location.pathname === item.path 
                          ? "bg-accent text-accent-foreground font-semibold" 
                          : ""
                      }`}
                    >
                      {item.name}
                    </Button>
                  </Link>
                </motion.div>
              ))}
              <div className="pt-4 mt-2 border-t border-border/50">
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="hero" className="w-full gap-2">
                    <Sparkles className="w-4 h-4" />
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { Thermometer, Sparkles, Droplets, Leaf, Recycle, FlaskConical, ArrowRight, TrendingDown, Package } from "lucide-react";
import heroImage from "@/assets/hero-lotion-bar.jpg";
import product1 from "@/assets/product-1.png";
import product2 from "@/assets/product-2.png";
import product3 from "@/assets/product-3.png";
import product4 from "@/assets/product-4.png";
import product5 from "@/assets/product-5.png";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useState } from "react";
const fadeUp = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0
  },
  transition: {
    duration: 0.6
  }
};
const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};
const formulationData = [{
  name: "Beeswax",
  value: 35,
  color: "hsl(38 70% 55%)"
}, {
  name: "Shea Butter",
  value: 30,
  color: "hsl(340 65% 47%)"
}, {
  name: "Coconut Oil",
  value: 25,
  color: "hsl(160 50% 45%)"
}, {
  name: "Actives",
  value: 10,
  color: "hsl(350 70% 55%)"
}];
const costComparisonData = [{
  name: "Small Batch",
  cost: 85,
  color: "hsl(20 10% 60%)"
}, {
  name: "Industrial",
  cost: 25,
  color: "hsl(340 65% 47%)"
}];
const productImages = [
  { src: product1, alt: "Velour Lotion Bar - Three tins with rose petals", label: "Complete Set" },
  { src: product2, alt: "Velour Lotion Bar - Single tin side view", label: "Elegant Design" },
  { src: product3, alt: "Velour Lotion Bar - Open tin showing product", label: "Pure Formula" },
  { src: product4, alt: "Velour Lotion Bar - Product with actual bar", label: "Natural Bar" },
  { src: product5, alt: "Velour Lotion Bar - Top view", label: "Artisan Crafted" },
];

const Index = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  
  return <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden">
        {/* Premium background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-80 h-80 bg-pink-medium/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-accent/30 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl" />
        </div>

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-24 lg:pt-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} 
              className="space-y-8"
            >
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-accent/80 backdrop-blur-sm rounded-full px-5 py-2.5 border border-border/50"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Sustainable Skincare Innovation</span>
              </motion.div>
              
              <h1 className="font-display text-display-lg md:text-display-xl lg:text-display-2xl font-semibold text-foreground leading-[1.1] text-balance">
                The Future of{" "}
                <span className="text-gradient">Sustainable</span>{" "}
                Skincare
              </h1>
              
              <p className="text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed">
                An industrial-grade, anhydrous lotion bar engineered for peak stability and zero-waste luxury. Advanced microencapsulation technology meets eco-conscious design.
              </p>
              
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Thermometer, text: "37°C Thermal Lock" },
                  { icon: Package, text: "Only 25 PKR/50g" },
                  { icon: Leaf, text: "100% Natural" },
                ].map((item, index) => (
                  <motion.div 
                    key={item.text}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-sm border border-border/50"
                  >
                    <item.icon className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <Link to="/science">
                  <Button variant="hero" size="lg" className="gap-2">
                    Explore The Science
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg">
                    Contact Us
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} 
              className="relative"
            >
              <div className="relative">
                {/* Glow effect behind image */}
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-accent/20 to-gold/10 rounded-[2rem] blur-2xl opacity-60" />
                
                <div className="relative rounded-3xl overflow-hidden shadow-elevated premium-border">
                  <img 
                    src={heroImage} 
                    alt="Velour Lotion Bar - Sustainable skincare product" 
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
                  
                  {/* Floating badge */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="absolute bottom-6 left-6 right-6 bg-card/90 backdrop-blur-xl rounded-2xl p-4 border border-border/50 shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Premium Quality</p>
                        <p className="font-display text-lg font-semibold text-foreground">Artisan Crafted</p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-premium-gradient flex items-center justify-center shadow-glow">
                        <Sparkles className="w-5 h-5 text-primary-foreground" />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Stats with Charts */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div initial="initial" whileInView="animate" viewport={{
          once: true
        }} variants={staggerContainer} className="text-center max-w-3xl mx-auto mb-16">
            <motion.span variants={fadeUp} className="text-pink-deep font-medium text-sm uppercase tracking-wider">
              At A Glance
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
              The Velour Advantage
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Formulation Chart */}
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="bg-card-gradient rounded-2xl p-8 shadow-elevated border border-border">
              <h3 className="font-display text-xl font-semibold text-foreground mb-6 text-center">
                Natural Formulation
              </h3>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={formulationData} cx="50%" cy="50%" innerRadius={45} outerRadius={80} paddingAngle={3} dataKey="value">
                      {formulationData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} formatter={(value: number) => [`${value}%`, '']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {formulationData.map(item => <div key={item.name} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{
                  backgroundColor: item.color
                }} />
                    <span className="text-muted-foreground">{item.name} ({item.value}%)</span>
                  </div>)}
              </div>
            </motion.div>

            {/* Cost Comparison Chart */}
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="bg-card-gradient rounded-2xl p-8 shadow-elevated border border-border">
              <div className="flex items-center justify-center gap-3 mb-6">
                <TrendingDown className="w-6 h-6 text-pink-deep" />
                <h3 className="font-display text-xl font-semibold text-foreground">Cost at Scale (PKR/unit)</h3>
              </div>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={costComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" tick={{
                    fill: 'hsl(var(--muted-foreground))',
                    fontSize: 12
                  }} />
                    <YAxis tick={{
                    fill: 'hsl(var(--muted-foreground))',
                    fontSize: 12
                  }} />
                    <Tooltip contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} formatter={(value: number) => [`PKR ${value}`, 'Cost']} />
                    <Bar dataKey="cost" radius={[8, 8, 0, 0]}>
                      {costComparisonData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center text-sm text-muted-foreground mt-4">
                70% cost reduction through industrial scale production
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Gallery Section */}
      <section className="py-20 lg:py-28 bg-secondary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.span variants={fadeUp} className="text-pink-deep font-medium text-sm uppercase tracking-wider">
              Our Product
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
              Artisan Crafted Beauty
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg">
              Each Velour lotion bar is carefully handcrafted with premium natural ingredients, packaged in elegant reusable tins.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-elevated bg-card aspect-square">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  src={productImages[selectedImage].src}
                  alt={productImages[selectedImage].alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg px-4 py-2">
                  <span className="font-medium text-foreground">{productImages[selectedImage].label}</span>
                </div>
              </div>
            </motion.div>

            {/* Thumbnails Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="grid grid-cols-3 gap-4">
                {productImages.map((image, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedImage(index)}
                    className={`relative rounded-xl overflow-hidden aspect-square transition-all duration-300 ${
                      selectedImage === index
                        ? 'ring-4 ring-primary shadow-elevated'
                        : 'ring-2 ring-border hover:ring-primary/50 shadow-soft'
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </motion.button>
                ))}
              </div>
              
              <div className="bg-card-gradient rounded-2xl p-6 border border-border">
                <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                  Premium Packaging
                </h3>
                <ul className="space-y-3">
                  {[
                    "Reusable aluminum tins with airtight seal",
                    "Elegant pink & white branded design",
                    "Eco-friendly and recyclable materials",
                    "Perfect for travel and everyday use",
                    "50g net weight per bar"
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Science Preview Section */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div initial="initial" whileInView="animate" viewport={{
          once: true
        }} variants={staggerContainer} className="text-center max-w-3xl mx-auto mb-16">
            <motion.span variants={fadeUp} className="text-pink-deep font-medium text-sm uppercase tracking-wider">
              The Technology
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
              Engineered for Your Skin
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg">
              Our proprietary formulation combines ancient wisdom with modern science for a truly revolutionary skincare experience.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[{
            icon: Thermometer,
            title: "37°C Thermal Lock",
            description: "Our lipid matrix is engineered with a specific 35:30:25 ratio of Beeswax, Shea Butter, and Coconut Oil to ensure it only melts at human body temperature."
          }, {
            icon: FlaskConical,
            title: "Microencapsulation",
            description: "We use spray-drying to lock botanical actives into micro-spheres. This prevents oxidation and ensures the fragrance lasts 3x longer than traditional bars."
          }, {
            icon: Droplets,
            title: "Anhydrous Formula",
            description: "By removing water, we've eliminated the need for parabens and synthetic preservatives, making it safer for sensitive skin."
          }].map((item, index) => <motion.div key={item.title} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} className="bg-card-gradient rounded-2xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 border border-border">
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>)}
          </div>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-center mt-12">
            <Link to="/science">
              <Button variant="outline" size="lg">
                Learn More About Our Science
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} className="space-y-6">
              <span className="text-pink-deep font-medium text-sm uppercase tracking-wider">
                Sustainability
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
                Good for Your Skin,{" "}
                <span className="text-gradient">Better for the Planet</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Every aspect of Velour is designed with environmental consciousness in mind. From our waterless formula to our plastic-free packaging, we are committed to sustainable beauty.
              </p>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} className="grid gap-6">
              {[{
              icon: Recycle,
              title: "Plastic-Free",
              description: "Sold in compostable paper or reusable tins"
            }, {
              icon: Droplets,
              title: "Waterless",
              description: "Reduces shipping weight and carbon footprint by 40%"
            }, {
              icon: Leaf,
              title: "Locally Sourced",
              description: "Ingredients optimized for the Pakistani supply chain"
            }].map((item, index) => <motion.div key={item.title} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: index * 0.1
            }} className="flex items-start gap-4 bg-card rounded-xl p-6 shadow-soft">
                  <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>)}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-pink-soft to-rose-accent">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Ready to Experience Velour?
            </h2>
            <p className="text-muted-foreground text-lg">
              Discover the perfect blend of science and sustainability. Contact our team to learn more about our revolutionary lotion bar.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link to="/contact">
                <Button variant="hero" size="lg">
                  Get In Touch
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/economics">
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>;
};
export default Index;
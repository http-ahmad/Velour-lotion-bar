import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Leaf, Recycle, Droplets, TreePine, Wind, Sun, PackageCheck, Globe, TrendingDown, Heart } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";

const impactData = [
  { month: "Jan", traditional: 100, velour: 15 },
  { month: "Feb", traditional: 100, velour: 14 },
  { month: "Mar", traditional: 100, velour: 13 },
  { month: "Apr", traditional: 100, velour: 12 },
  { month: "May", traditional: 100, velour: 11 },
  { month: "Jun", traditional: 100, velour: 10 },
];

const wasteReductionData = [
  { category: "Plastic", reduction: 100, color: "#be185d" },
  { category: "Water", reduction: 85, color: "#3b82f6" },
  { category: "Carbon", reduction: 65, color: "#10b981" },
  { category: "Packaging", reduction: 90, color: "#f59e0b" },
];

const sustainabilityPillars = [
  {
    icon: PackageCheck,
    title: "Zero-Waste Packaging",
    description: "Biodegradable packaging made from recycled materials. No plastic, ever.",
    stats: "100% plastic-free"
  },
  {
    icon: Droplets,
    title: "Anhydrous Formula",
    description: "Water-free formulation means no preservatives needed and longer shelf life.",
    stats: "0% water content"
  },
  {
    icon: TreePine,
    title: "Sustainable Sourcing",
    description: "All ingredients ethically sourced from certified sustainable suppliers.",
    stats: "100% traceable"
  },
  {
    icon: Recycle,
    title: "Circular Economy",
    description: "Designed for complete biodegradability at end of product life.",
    stats: "Fully compostable"
  },
];

const environmentalBenefits = [
  {
    icon: TrendingDown,
    title: "Carbon Footprint",
    value: "-65%",
    description: "Reduced carbon emissions compared to liquid lotions"
  },
  {
    icon: Droplets,
    title: "Water Saved",
    value: "500L",
    description: "Per 1000 units produced vs traditional lotions"
  },
  {
    icon: Leaf,
    title: "Trees Protected",
    value: "Zero",
    description: "Deforestation for palm oil - we use alternatives"
  },
  {
    icon: Wind,
    title: "Air Quality",
    value: "+40%",
    description: "Better indoor air quality with no aerosols"
  },
];

const Sustainability = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-28 lg:py-40 bg-hero-gradient relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute top-20 left-10 w-96 h-96 bg-emerald-500 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute bottom-10 right-10 w-72 h-72 bg-teal-400 rounded-full blur-3xl"
        />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block text-emerald-600 font-medium text-sm uppercase tracking-widest bg-emerald-100 px-6 py-2 rounded-full mb-8"
            >
              🌍 Environmental Impact
            </motion.span>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-8">
              Sustainable by <span className="text-gradient">Design</span>
            </h1>
            
            <p className="text-muted-foreground text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto">
              Every decision in our product development prioritizes environmental responsibility 
              without compromising on quality or efficacy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sustainability Pillars */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Sustainability Pillars
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Four core principles guide every aspect of Velour development
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {sustainabilityPillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-card rounded-2xl p-6 shadow-card border border-border text-center group hover:shadow-elevated transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow"
                >
                  <pillar.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {pillar.description}
                </p>
                <span className="inline-block text-xs font-bold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
                  {pillar.stats}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental Impact Comparison */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Environmental Impact Comparison
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Velour vs Traditional Liquid Lotions - Plastic Waste Index
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-card rounded-3xl p-8 shadow-elevated border border-border"
          >
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={impactData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="traditional" 
                    stackId="1"
                    stroke="#ef4444" 
                    fill="#ef444440" 
                    name="Traditional Lotion"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="velour" 
                    stackId="2"
                    stroke="#10b981" 
                    fill="#10b98140" 
                    name="Velour Bar"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-8 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-sm text-muted-foreground">Traditional Lotion</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-sm text-muted-foreground">Velour Bar</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Waste Reduction */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Waste Reduction Impact
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Percentage reduction compared to traditional skincare products
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto bg-card rounded-3xl p-8 shadow-elevated border border-border"
          >
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={wasteReductionData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" />
                  <YAxis dataKey="category" type="category" stroke="hsl(var(--muted-foreground))" width={80} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`${value}% reduction`, '']}
                  />
                  <Bar dataKey="reduction" radius={[0, 8, 8, 0]}>
                    {wasteReductionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Environmental Benefits Grid */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-emerald-50 via-teal-50/50 to-green-50/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Measurable Environmental Benefits
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real impact numbers that demonstrate our commitment
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {environmentalBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-card border border-border text-center"
              >
                <benefit.icon className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
                <p className="text-3xl font-display font-bold text-foreground mb-1">{benefit.value}</p>
                <h3 className="font-medium text-foreground mb-2">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-8"
            >
              <Heart className="w-10 h-10 text-white" />
            </motion.div>
            
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our Commitment to the Planet
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              We believe that luxury skincare should not come at the cost of our environment. 
              Every Velour bar represents our dedication to proving that sustainable products 
              can deliver superior performance while protecting the planet for future generations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["Carbon Neutral Goal", "B Corp Pending", "1% for the Planet"].map((badge) => (
                <span key={badge} className="text-sm font-medium text-emerald-600 bg-emerald-100 px-4 py-2 rounded-full">
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Sustainability;
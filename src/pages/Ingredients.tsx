import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Droplets, Leaf, Shield, Sparkles, Heart, Sun, Zap, ThermometerSun } from "lucide-react";

const primaryIngredients = [
  {
    name: "Shea Butter",
    scientific: "Butyrospermum Parkii",
    percentage: "35%",
    icon: Heart,
    color: "hsl(340 65% 47%)",
    benefits: ["Deep moisturization", "Rich in vitamins A & E", "Anti-inflammatory properties"],
    description: "Extracted from African shea tree nuts, this butter provides intense hydration and forms a protective barrier on skin."
  },
  {
    name: "Beeswax",
    scientific: "Cera Alba",
    percentage: "25%",
    icon: Shield,
    color: "hsl(38 70% 55%)",
    benefits: ["Natural emulsifier", "Creates protective layer", "Helps retain moisture"],
    description: "Sustainably sourced beeswax acts as a natural binding agent while locking in moisture and protecting skin."
  },
  {
    name: "Coconut Oil",
    scientific: "Cocos Nucifera",
    percentage: "20%",
    icon: Droplets,
    color: "hsl(160 50% 45%)",
    benefits: ["Antimicrobial", "Quick absorption", "Softens skin"],
    description: "Virgin coconut oil penetrates deeply to nourish skin while providing natural antibacterial protection."
  },
  {
    name: "Cocoa Butter",
    scientific: "Theobroma Cacao",
    percentage: "10%",
    icon: Sparkles,
    color: "hsl(350 70% 55%)",
    benefits: ["Rich antioxidants", "Improves elasticity", "Reduces scars"],
    description: "Pure cocoa butter adds richness and helps improve skin elasticity while providing antioxidant protection."
  },
];

const activeIngredients = [
  {
    name: "Vitamin E",
    scientific: "Tocopherol",
    icon: Sun,
    benefits: "Powerful antioxidant that protects skin from environmental damage and promotes healing.",
  },
  {
    name: "Jojoba Oil",
    scientific: "Simmondsia Chinensis",
    icon: Leaf,
    benefits: "Mimics skin's natural sebum for balanced hydration without clogging pores.",
  },
  {
    name: "Aloe Vera Extract",
    scientific: "Aloe Barbadensis",
    icon: Zap,
    benefits: "Soothes irritated skin and provides cooling relief while boosting hydration.",
  },
  {
    name: "Lavender Essential Oil",
    scientific: "Lavandula Angustifolia",
    icon: ThermometerSun,
    benefits: "Calming aromatherapy with natural antiseptic and anti-inflammatory properties.",
  },
];

const Ingredients = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 lg:pt-44 pb-20 lg:pb-28 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-80 h-80 bg-accent/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float-delayed" />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 text-accent-foreground font-medium text-sm uppercase tracking-widest bg-accent/60 backdrop-blur-sm px-6 py-2.5 rounded-full mb-8 border border-border/50"
            >
              <Leaf className="w-4 h-4" />
              Natural Formulation
            </motion.span>
            
            <h1 className="font-display text-display-lg md:text-display-xl lg:text-display-2xl font-semibold text-foreground mb-8">
              Premium <span className="text-gradient">Ingredients</span>
            </h1>
            
            <p className="text-muted-foreground text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto">
              Every ingredient is carefully selected for its proven efficacy, sustainability, 
              and compatibility with all skin types. 100% natural, 0% compromise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Primary Ingredients */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Primary Ingredients
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The foundation of our formulation - each ingredient plays a crucial role
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {primaryIngredients.map((ingredient, index) => (
              <motion.div
                key={ingredient.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-card rounded-3xl p-8 shadow-card border border-border hover:shadow-elevated transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${ingredient.color}20` }}
                  >
                    <ingredient.icon className="w-8 h-8" style={{ color: ingredient.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {ingredient.name}
                      </h3>
                      <span 
                        className="text-sm font-bold px-3 py-1 rounded-full"
                        style={{ backgroundColor: `${ingredient.color}20`, color: ingredient.color }}
                      >
                        {ingredient.percentage}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground italic">{ingredient.scientific}</p>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {ingredient.description}
                </p>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">Key Benefits:</p>
                  <div className="flex flex-wrap gap-2">
                    {ingredient.benefits.map((benefit) => (
                      <span 
                        key={benefit}
                        className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Composition Chart */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-card rounded-3xl p-8 lg:p-10 shadow-elevated border border-border">
              <h3 className="font-display text-2xl font-semibold text-foreground mb-8 text-center">
                Formulation Composition
              </h3>
              <div className="space-y-6">
                {primaryIngredients.map((ingredient, index) => (
                  <motion.div
                    key={ingredient.name}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-foreground">{ingredient.name}</span>
                      <span className="text-muted-foreground font-semibold">{ingredient.percentage}</span>
                    </div>
                    <div className="h-4 bg-border rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: ingredient.percentage }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                        className="h-full rounded-full relative"
                        style={{ backgroundColor: ingredient.color }}
                      >
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-sm"
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-foreground">Active Ingredients & Oils</span>
                    <span className="text-muted-foreground font-semibold">10%</span>
                  </div>
                  <div className="h-4 bg-border rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "10%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full relative bg-gradient-to-r from-pink-medium to-rose-accent"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Active Ingredients */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Active Ingredients
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Specialized ingredients that enhance the formula with targeted benefits
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {activeIngredients.map((ingredient, index) => (
              <motion.div
                key={ingredient.name}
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
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-medium to-rose-accent flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow"
                >
                  <ingredient.icon className="w-7 h-7 text-primary-foreground" />
                </motion.div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {ingredient.name}
                </h3>
                <p className="text-xs text-muted-foreground italic mb-3">{ingredient.scientific}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {ingredient.benefits}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-pink-soft via-rose-accent/20 to-pink-medium/10">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
              Quality Standards
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { title: "100% Natural", desc: "No synthetic additives or preservatives" },
                { title: "Cruelty-Free", desc: "Never tested on animals" },
                { title: "Lab Verified", desc: "Every batch tested for purity" },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-card border border-border"
                >
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Ingredients;
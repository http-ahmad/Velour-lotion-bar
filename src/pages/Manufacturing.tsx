import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Factory, Thermometer, FlaskConical, Package, CheckCircle2, ArrowRight, Clock, Gauge } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie } from "recharts";

const processTimeData = [
  { phase: "Phase A", time: 45, color: "#f97316" },
  { phase: "Phase B", time: 60, color: "#3b82f6" },
  { phase: "Mixing", time: 20, color: "#10b981" },
  { phase: "Molding", time: 30, color: "#8b5cf6" },
  { phase: "QC", time: 15, color: "#be185d" },
];

const efficiencyData = [
  { subject: "Temperature Control", A: 95, fullMark: 100 },
  { subject: "Mixing Efficiency", A: 88, fullMark: 100 },
  { subject: "Yield Rate", A: 92, fullMark: 100 },
  { subject: "Energy Usage", A: 85, fullMark: 100 },
  { subject: "Quality Score", A: 97, fullMark: 100 },
  { subject: "Speed", A: 80, fullMark: 100 },
];

const resourceAllocationData = [
  { name: "Raw Materials", value: 40, color: "#be185d" },
  { name: "Equipment", value: 25, color: "#f97316" },
  { name: "Labor", value: 20, color: "#3b82f6" },
  { name: "Quality Control", value: 15, color: "#10b981" },
];

const Manufacturing = () => {
  const phases = [
    {
      id: "phaseB",
      title: "Phase B: Spray-Dried Active",
      color: "from-blue-100 to-blue-200",
      borderColor: "border-blue-300",
      steps: [
        { name: "Lavender EO", description: "Pure essential oil input" },
        { name: "Mix & Emulsify", description: "High-shear blending" },
        { name: "Spray Drying", description: "Convert to powder" },
        { name: "Powdered Active", description: "Output: Phase B" },
      ],
    },
    {
      id: "phaseA",
      title: "Phase A: Base",
      color: "from-orange-100 to-orange-200",
      borderColor: "border-orange-300",
      steps: [
        { name: "Shea Butter + Beeswax", description: "Raw material input" },
        { name: "Weigh & Combine", description: "Precise measurement" },
        { name: "Controlled Heating (70°C)", description: "Melt all solids" },
        { name: "Cooling to Pour Temp (45°C)", description: "Prepare for mixing" },
        { name: "Molten Lipid Base A", description: "Output: Phase A" },
      ],
    },
    {
      id: "final",
      title: "Final Processing & QC",
      color: "from-green-100 to-green-200",
      borderColor: "border-green-300",
      steps: [
        { name: "Coconut Oil", description: "Additional carrier oil" },
        { name: "Final Mixing & Molding", description: "Add B to A at 45°C" },
        { name: "Testing & QC", description: "Quality control check" },
        { name: "Packaging & Labeling", description: "Final preparation" },
        { name: "End Product: Velour Lotion Bar", description: "Ready for distribution" },
      ],
    },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-hero-gradient">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-pink-deep font-medium text-sm uppercase tracking-wider">
              The Process
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Industrial <span className="text-gradient">Manufacturing</span>
            </h1>
            <p className="text-muted-foreground text-lg lg:text-xl">
              A detailed look at our precision-engineered production process, from raw materials to finished product.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Time Analysis */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Production Time Analysis
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Total batch production time: 170 minutes for optimal quality
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Process Time Bar Chart */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-elevated border border-border"
            >
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-pink-deep" />
                <h3 className="font-display text-xl font-semibold text-foreground">Time per Phase (minutes)</h3>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={processTimeData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      type="number" 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <YAxis 
                      type="category" 
                      dataKey="phase" 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      width={80}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                      formatter={(value: number) => [`${value} min`, 'Duration']}
                    />
                    <Bar dataKey="time" radius={[0, 8, 8, 0]}>
                      {processTimeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Efficiency Radar Chart */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-elevated border border-border"
            >
              <div className="flex items-center gap-3 mb-6">
                <Gauge className="w-6 h-6 text-pink-deep" />
                <h3 className="font-display text-xl font-semibold text-foreground">Process Efficiency Metrics</h3>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={efficiencyData}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis 
                      dataKey="subject" 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                    />
                    <PolarRadiusAxis 
                      angle={30} 
                      domain={[0, 100]}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                    />
                    <Radar
                      name="Efficiency"
                      dataKey="A"
                      stroke="#be185d"
                      fill="#be185d"
                      fillOpacity={0.4}
                      strokeWidth={2}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>

          {/* Resource Allocation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card-gradient rounded-2xl p-8 shadow-elevated border border-border"
          >
            <h3 className="font-display text-2xl font-semibold text-foreground mb-8 text-center">
              Resource Allocation
            </h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={resourceAllocationData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, value }) => `${value}%`}
                    >
                      {resourceAllocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                {resourceAllocationData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-foreground font-medium">{item.name}</span>
                    </div>
                    <span className="text-muted-foreground font-semibold">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Production Process Flow
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our three-phase production system ensures consistent quality and optimal ingredient integration.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {phases.map((phase, phaseIndex) => (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: phaseIndex * 0.15 }}
                className={`rounded-2xl p-6 bg-gradient-to-b ${phase.color} border ${phase.borderColor} shadow-card`}
              >
                <h3 className="font-display text-xl font-semibold text-foreground mb-6 text-center">
                  {phase.title}
                </h3>
                <div className="space-y-4">
                  {phase.steps.map((step, stepIndex) => (
                    <motion.div
                      key={step.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: phaseIndex * 0.15 + stepIndex * 0.05 }}
                      className="bg-card/80 backdrop-blur rounded-xl p-4 shadow-soft"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/80 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-primary-foreground">{stepIndex + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{step.name}</p>
                          <p className="text-xs text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                      {stepIndex < phase.steps.length - 1 && (
                        <div className="flex justify-center mt-2">
                          <ArrowRight className="w-4 h-4 text-muted-foreground rotate-90" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Process Steps */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Industrial Process Details
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Thermometer,
                title: "Phase A: Lipid Melting",
                description: "Controlled heating of raw waxes and butters in jacketed stainless steel vessels at precisely 70°C."
              },
              {
                icon: FlaskConical,
                title: "Phase B: Active Integration",
                description: "High-shear blending of microencapsulated lavender and botanical oils using spray-drying technology."
              },
              {
                icon: Package,
                title: "Phase C: Molding & Cooling",
                description: "Precise volumetric filling into biodegradable molds followed by rapid cooling to set the crystal structure."
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-card border border-border"
              >
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
                <Factory className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Quality Control & Scale-Up
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Every batch undergoes rigorous physical and sensory testing to ensure consistency and quality. Our pilot scale production allows for flexible manufacturing while maintaining industrial standards.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                "Physical property testing (hardness, melting point)",
                "Sensory evaluation (texture, fragrance intensity)",
                "Stability testing under various conditions",
                "Batch-to-batch consistency verification",
                "Packaging integrity assessment",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 bg-card rounded-xl p-4 shadow-soft"
                >
                  <CheckCircle2 className="w-5 h-5 text-pink-deep flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Manufacturing;

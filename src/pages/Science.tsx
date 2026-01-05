import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Thermometer, FlaskConical, Droplets, Beaker, Atom, Shield } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from "recharts";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const formulationData = [
  { name: "Beeswax", value: 35, color: "#f59e0b" },
  { name: "Shea Butter", value: 30, color: "#fb7185" },
  { name: "Coconut Oil", value: 25, color: "#10b981" },
  { name: "Encapsulated Actives", value: 10, color: "#be185d" },
];

const meltingCurveData = [
  { temp: 20, viscosity: 100, state: "Solid" },
  { temp: 25, viscosity: 98, state: "Solid" },
  { temp: 30, viscosity: 90, state: "Softening" },
  { temp: 33, viscosity: 70, state: "Softening" },
  { temp: 35, viscosity: 40, state: "Melting" },
  { temp: 37, viscosity: 10, state: "Liquid" },
  { temp: 40, viscosity: 5, state: "Liquid" },
];

const fragranceRetentionData = [
  { month: "0", traditional: 100, encapsulated: 100 },
  { month: "3", traditional: 60, encapsulated: 95 },
  { month: "6", traditional: 35, encapsulated: 88 },
  { month: "9", traditional: 15, encapsulated: 80 },
  { month: "12", traditional: 5, encapsulated: 72 },
];

const Science = () => {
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
              The Science
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Engineered for <span className="text-gradient">Excellence</span>
            </h1>
            <p className="text-muted-foreground text-lg lg:text-xl">
              Discover the advanced technology behind Velour Lotion Bar - where chemical engineering meets skincare innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 37°C Thermal Lock */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
                <Thermometer className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                The 37°C Thermal Lock
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our lipid matrix is engineered with a specific <strong>35:30:25 ratio</strong> of Beeswax, Shea Butter, and Coconut Oil to ensure it only melts at human body temperature.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This precise formulation means the bar stays solid during storage and transport, but transforms into a silky lotion the moment it touches your skin.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Pie Chart for Formulation */}
              <div className="bg-card-gradient rounded-2xl p-6 shadow-elevated border border-border">
                <h3 className="font-display text-xl font-semibold text-foreground mb-4 text-center">Formulation Composition</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={formulationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={90}
                        paddingAngle={3}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                        labelLine={false}
                      >
                        {formulationData.map((entry, index) => (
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
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {formulationData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Melting Curve Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
              <h3 className="font-display text-2xl font-semibold text-foreground mb-2 text-center">
                Thermal Response Curve
              </h3>
              <p className="text-muted-foreground text-center mb-6">
                Viscosity change as temperature approaches body temperature (37°C)
              </p>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={meltingCurveData}>
                    <defs>
                      <linearGradient id="viscosityGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#be185d" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#be185d" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="temp" 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      label={{ value: 'Temperature (°C)', position: 'bottom', fill: 'hsl(var(--muted-foreground))' }}
                    />
                    <YAxis 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      label={{ value: 'Viscosity (%)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                      formatter={(value: number) => [`${value}%`, 'Viscosity']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="viscosity" 
                      stroke="#be185d" 
                      strokeWidth={3}
                      fill="url(#viscosityGradient)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Microencapsulation */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              {/* Fragrance Retention Chart */}
              <div className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6 text-center">
                  Fragrance Retention Over Time
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={fragranceRetentionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="month" 
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                        label={{ value: 'Months', position: 'bottom', fill: 'hsl(var(--muted-foreground))' }}
                      />
                      <YAxis 
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                        label={{ value: 'Retention (%)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="traditional" 
                        stroke="#9ca3af" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={{ fill: '#9ca3af' }}
                        name="Traditional"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="encapsulated" 
                        stroke="#be185d" 
                        strokeWidth={3}
                        dot={{ fill: '#be185d' }}
                        name="Encapsulated"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-0.5 bg-muted-foreground" style={{ borderTop: '2px dashed #9ca3af' }} />
                    <span className="text-muted-foreground">Traditional</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-0.5 bg-pink-deep" />
                    <span className="text-muted-foreground">Encapsulated</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 order-1 lg:order-2"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
                <FlaskConical className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Microencapsulation Technology
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We use advanced <strong>spray-drying technology</strong> to lock botanical actives into micro-spheres. This innovative approach prevents oxidation and ensures the fragrance lasts 3x longer than traditional bars.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card rounded-xl p-4 shadow-soft">
                  <p className="text-2xl font-display font-bold text-pink-deep">3x</p>
                  <p className="text-sm text-muted-foreground">Longer lasting fragrance</p>
                </div>
                <div className="bg-card rounded-xl p-4 shadow-soft">
                  <p className="text-2xl font-display font-bold text-pink-deep">0%</p>
                  <p className="text-sm text-muted-foreground">Oxidation rate</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Anhydrous Formula */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6">
              <Droplets className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Anhydrous Formula
            </h2>
            <p className="text-muted-foreground text-lg">
              By removing water from our formulation, we have eliminated the need for parabens and synthetic preservatives, making Velour safer for sensitive skin.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Beaker,
                title: "Zero Water Content",
                description: "Our anhydrous (water-free) formula means no breeding ground for bacteria or mold."
              },
              {
                icon: Shield,
                title: "Preservative-Free",
                description: "Without water, there is no need for harsh chemical preservatives like parabens."
              },
              {
                icon: Atom,
                title: "Enhanced Stability",
                description: "24-month shelf life without refrigeration or special storage requirements."
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card-gradient rounded-2xl p-8 shadow-card border border-border text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
              Technical Specifications
            </h2>
            <div className="bg-card rounded-2xl overflow-hidden shadow-elevated border border-border">
              <table className="w-full">
                <tbody>
                  {[
                    { property: "Physical State", value: "Solid Anhydrous Bar" },
                    { property: "Melting Point", value: "37°C" },
                    { property: "Shelf Life", value: "24 Months" },
                    { property: "Weight per Unit", value: "50g" },
                    { property: "Key Ingredients", value: "Beeswax, Shea Butter, Coconut Oil, Encapsulated Actives" },
                  ].map((row, index) => (
                    <tr key={row.property} className={index % 2 === 0 ? "bg-secondary/30" : ""}>
                      <td className="px-6 py-4 text-muted-foreground font-medium">{row.property}</td>
                      <td className="px-6 py-4 text-foreground text-right">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Science;

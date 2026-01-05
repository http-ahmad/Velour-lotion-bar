import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { TrendingDown, DollarSign, Factory, Package, TrendingUp, Target } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line, PieChart, Pie, AreaChart, Area, ComposedChart } from "recharts";
const costData = [{
  name: "Raw Materials",
  unit: 18,
  batch: 360000,
  color: "#be185d"
}, {
  name: "Packaging",
  unit: 4,
  batch: 80000,
  color: "#f97316"
}, {
  name: "Utilities",
  unit: 2,
  batch: 40000,
  color: "#3b82f6"
}, {
  name: "Labor",
  unit: 1,
  batch: 20000,
  color: "#10b981"
}];
const scaleComparisonData = [{
  scale: "Lab (10 units)",
  cost: 120,
  efficiency: 20
}, {
  scale: "Pilot (100 units)",
  cost: 85,
  efficiency: 45
}, {
  scale: "Small (1K units)",
  cost: 50,
  efficiency: 65
}, {
  scale: "Medium (10K units)",
  cost: 35,
  efficiency: 80
}, {
  scale: "Industrial (20K units)",
  cost: 25,
  efficiency: 95
}];
const profitProjectionData = [{
  month: "M1",
  revenue: 50000,
  cost: 40000,
  profit: 10000
}, {
  month: "M2",
  revenue: 80000,
  cost: 55000,
  profit: 25000
}, {
  month: "M3",
  revenue: 120000,
  cost: 75000,
  profit: 45000
}, {
  month: "M4",
  revenue: 180000,
  cost: 100000,
  profit: 80000
}, {
  month: "M5",
  revenue: 250000,
  cost: 130000,
  profit: 120000
}, {
  month: "M6",
  revenue: 350000,
  cost: 170000,
  profit: 180000
}];
const marketShareData = [{
  name: "Local Market",
  value: 45,
  color: "#be185d"
}, {
  name: "Regional",
  value: 30,
  color: "#f97316"
}, {
  name: "National",
  value: 20,
  color: "#3b82f6"
}, {
  name: "Export",
  value: 5,
  color: "#10b981"
}];
const roiData = [{
  year: "Y1",
  roi: -15
}, {
  year: "Y2",
  roi: 25
}, {
  year: "Y3",
  roi: 65
}, {
  year: "Y4",
  roi: 120
}, {
  year: "Y5",
  roi: 200
}];
const Economics = () => {
  return <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-hero-gradient">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="text-center max-w-3xl mx-auto">
            <span className="text-pink-deep font-medium text-sm uppercase tracking-wider">
              Techno-Economic Analysis
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              The <span className="text-gradient">Economics</span> of Scale
            </h1>
            <p className="text-muted-foreground text-lg lg:text-xl">
              A comprehensive analysis of production costs, scalability, and market viability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[{
            label: "Small Batch Cost",
            value: "85 PKR",
            sublabel: "Per Unit",
            icon: Package
          }, {
            label: "Industrial Scale",
            value: "25 PKR",
            sublabel: "Per Unit (1 Ton)",
            icon: Factory
          }, {
            label: "Cost Reduction",
            value: "70%",
            sublabel: "Labor Savings",
            icon: TrendingDown
          }, {
            label: "Basis",
            value: "50g",
            sublabel: "Per Unit Weight",
            icon: DollarSign
          }].map((item, index) => <motion.div key={item.label} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1
          }} className="bg-card-gradient rounded-2xl p-6 shadow-card border border-border text-center">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <p className="text-3xl font-display font-bold text-foreground">{item.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{item.sublabel}</p>
                <p className="text-xs text-pink-deep font-medium mt-2">{item.label}</p>
              </motion.div>)}
          </div>

          {/* Cost Breakdown Chart */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
            <h2 className="font-display text-2xl font-bold text-foreground mb-2 text-center">
              Industrial Cost Analysis
            </h2>
            <p className="text-muted-foreground text-center mb-8">
              Basis: 1 Ton Production / 25 PKR per 50g Unit
            </p>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={costData} margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 5
              }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{
                  fill: 'hsl(var(--muted-foreground))',
                  fontSize: 12
                }} axisLine={{
                  stroke: 'hsl(var(--border))'
                }} />
                  <YAxis tick={{
                  fill: 'hsl(var(--muted-foreground))',
                  fontSize: 12
                }} axisLine={{
                  stroke: 'hsl(var(--border))'
                }} label={{
                  value: 'Cost per 50g Unit (PKR)',
                  angle: -90,
                  position: 'insideLeft',
                  fill: 'hsl(var(--muted-foreground))'
                }} />
                  <Tooltip contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  boxShadow: 'var(--shadow-card)'
                }} formatter={(value: number, name: string) => [`PKR ${value}`, name === 'unit' ? 'Per Unit' : 'Batch Total']} />
                  <Bar dataKey="unit" radius={[8, 8, 0, 0]}>
                    {costData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scale Economics */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Economies of Scale
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Cost reduction and efficiency gains as production volume increases
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Scale vs Cost Chart */}
            <motion.div initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
              <div className="flex items-center gap-3 mb-6">
                <TrendingDown className="w-6 h-6 text-pink-deep" />
                <h3 className="font-display text-xl font-semibold text-foreground">Cost per Unit vs Scale</h3>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={scaleComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="scale" tick={{
                    fill: 'hsl(var(--muted-foreground))',
                    fontSize: 10
                  }} angle={-20} textAnchor="end" height={60} />
                    <YAxis yAxisId="left" tick={{
                    fill: 'hsl(var(--muted-foreground))',
                    fontSize: 12
                  }} label={{
                    value: 'Cost (PKR)',
                    angle: -90,
                    position: 'insideLeft',
                    fill: 'hsl(var(--muted-foreground))'
                  }} />
                    <YAxis yAxisId="right" orientation="right" tick={{
                    fill: 'hsl(var(--muted-foreground))',
                    fontSize: 12
                  }} label={{
                    value: 'Efficiency (%)',
                    angle: 90,
                    position: 'insideRight',
                    fill: 'hsl(var(--muted-foreground))'
                  }} />
                    <Tooltip contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} />
                    <Bar yAxisId="left" dataKey="cost" fill="#be185d" radius={[4, 4, 0, 0]} name="Cost (PKR)" />
                    <Line yAxisId="right" type="monotone" dataKey="efficiency" stroke="#10b981" strokeWidth={3} name="Efficiency (%)" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* ROI Projection */}
            <motion.div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-pink-deep" />
                <h3 className="font-display text-xl font-semibold text-foreground">5-Year ROI Projection</h3>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={roiData}>
                    <defs>
                      <linearGradient id="roiGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="year" tick={{
                    fill: 'hsl(var(--muted-foreground))',
                    fontSize: 12
                  }} />
                    <YAxis tick={{
                    fill: 'hsl(var(--muted-foreground))',
                    fontSize: 12
                  }} label={{
                    value: 'ROI (%)',
                    angle: -90,
                    position: 'insideLeft',
                    fill: 'hsl(var(--muted-foreground))'
                  }} />
                    <Tooltip contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} formatter={(value: number) => [`${value}%`, 'ROI']} />
                    <Area type="monotone" dataKey="roi" stroke="#10b981" strokeWidth={3} fill="url(#roiGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Revenue Projection & Market Share */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Revenue Projection */}
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
              <div className="flex items-center gap-3 mb-6">
                <DollarSign className="w-6 h-6 text-pink-deep" />
                <h3 className="font-display text-xl font-semibold text-foreground">6-Month Revenue Projection (PKR)</h3>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={profitProjectionData}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#be185d" stopOpacity={0.6} />
                        <stop offset="95%" stopColor="#be185d" stopOpacity={0.1} />
                      </linearGradient>
                      <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.6} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" tick={{
                    fill: 'hsl(var(--muted-foreground))',
                    fontSize: 12
                  }} />
                    <YAxis tick={{
                    fill: 'hsl(var(--muted-foreground))',
                    fontSize: 12
                  }} tickFormatter={value => `${value / 1000}K`} />
                    <Tooltip contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} formatter={(value: number) => [`PKR ${value.toLocaleString()}`, '']} />
                    <Area type="monotone" dataKey="revenue" stroke="#be185d" strokeWidth={2} fill="url(#revenueGradient)" name="Revenue" />
                    <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} fill="url(#profitGradient)" name="Profit" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full bg-pink-deep" />
                  <span className="text-muted-foreground">Revenue</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-muted-foreground">Profit</span>
                </div>
              </div>
            </motion.div>

            {/* Market Share Target */}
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
          }} className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-6 h-6 text-pink-deep" />
                <h3 className="font-display text-xl font-semibold text-foreground">Target Market Distribution</h3>
              </div>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={marketShareData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value">
                      {marketShareData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} formatter={(value: number) => [`${value}%`, '']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {marketShareData.map(item => <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{
                    backgroundColor: item.color
                  }} />
                      <span className="text-muted-foreground">{item.name}</span>
                    </div>
                    <span className="text-foreground font-medium">{item.value}%</span>
                  </div>)}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Cost Table */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
              Cost Breakdown Details
            </h2>
            <div className="bg-card rounded-2xl overflow-hidden shadow-elevated border border-border">
              <table className="w-full">
                <thead className="bg-primary/30">
                  <tr>
                    <th className="px-6 py-4 text-left text-foreground font-display">Category</th>
                    <th className="px-6 py-4 text-right text-foreground font-display">Per Unit 50g (PKR)</th>
                    <th className="px-6 py-4 text-right text-foreground font-display">Batch Total (20kg) (PKR)</th>
                  </tr>
                </thead>
                <tbody>
                  {costData.map((row, index) => <tr key={row.name} className={index % 2 === 0 ? "bg-secondary/30" : ""}>
                      <td className="px-6 py-4 text-foreground font-medium">{row.name}</td>
                      <td className="px-6 py-4 text-right text-muted-foreground">{row.unit}</td>
                      <td className="px-6 py-4 text-right text-muted-foreground">{row.batch.toLocaleString()}</td>
                    </tr>)}
                  <tr className="bg-primary/20 font-bold">
                    <td className="px-6 py-4 text-foreground">TOTAL</td>
                    <td className="px-6 py-4 text-right text-foreground">25</td>
                    <td className="px-6 py-4 text-right text-foreground">500,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Section */}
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
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Why Industrial Scale?
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Moving from small batch to industrial scale production dramatically reduces per-unit costs through several key factors:
              </p>
              <div className="space-y-4">
                {["Bulk procurement of raw materials at wholesale prices", "Automated molding reduces labor costs by 70%", "Optimized energy usage through continuous production", "Standardized packaging at industrial volumes"].map((item, index) => <motion.div key={item} initial={{
                opacity: 0,
                x: -20
              }} whileInView={{
                opacity: 1,
                x: 0
              }} viewport={{
                once: true
              }} transition={{
                delay: index * 0.1
              }} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-pink-deep mt-2 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </motion.div>)}
              </div>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} className="grid grid-cols-2 gap-6">
              <div className="bg-card-gradient rounded-2xl p-6 shadow-card border border-border text-center">
                <p className="text-4xl font-display font-bold text-pink-deep">85</p>
                <p className="text-sm text-muted-foreground mt-2">PKR/unit</p>
                <p className="text-xs text-foreground font-medium mt-1">Small Batch</p>
              </div>
              <div className="bg-card-gradient rounded-2xl p-6 shadow-card border border-border text-center">
                <p className="text-4xl font-display font-bold text-pink-deep">25</p>
                <p className="text-sm text-muted-foreground mt-2">PKR/unit</p>
                <p className="text-xs text-foreground font-medium mt-1">Industrial (1 Ton)</p>
              </div>
              <div className="col-span-2 bg-gradient-to-r from-pink-medium to-rose-accent rounded-2xl p-6 shadow-elevated text-center">
                <p className="text-5xl font-display font-bold text-primary-foreground">70%</p>
                <p className="text-primary-foreground/80 mt-2">Cost Reduction at Scale</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>;
};
export default Economics;
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Mail, Users, GraduationCap, Heart, Globe, Award, Beaker, Target, Lightbulb, BookOpen, FlaskConical, Leaf } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import uetLogo from "@/assets/uet-logo.png";
const teamMembers = [
  { 
    email: "2023ch224@student.uet.edu.pk", 
    name: "Muhammad Ahmad", 
    role: "Project Lead",
    bio: "Coordinates team efforts and ensures project milestones are met on schedule.",
    expertise: ["Project Management", "Team Leadership", "Strategic Planning"]
  },
  { 
    email: "2023ch208@student.uet.edu.pk", 
    name: "Alisha Naveed", 
    role: "Process Engineering",
    bio: "Designs and optimizes manufacturing processes for scalable production.",
    expertise: ["Process Design", "Heat Transfer", "Mass Balance"]
  },
  { 
    email: "2023ch238@student.uet.edu.pk", 
    name: "Mudassar Hussain", 
    role: "Economic Analysis",
    bio: "Conducts cost-benefit analysis and evaluates market viability.",
    expertise: ["Financial Modeling", "Market Analysis", "ROI Calculation"]
  },
  { 
    email: "2023ch228@student.uet.edu.pk", 
    name: "Dilsher Ahmad", 
    role: "Documentation",
    bio: "Maintains comprehensive project documentation and technical reports.",
    expertise: ["Technical Writing", "Report Generation", "Data Organization"]
  },
  { 
    email: "2023ch268@student.uet.edu.pk", 
    name: "Muhammad Zain", 
    role: "Quality Assurance",
    bio: "Ensures product quality through rigorous testing protocols.",
    expertise: ["Quality Control", "Testing Protocols", "Standards Compliance"]
  },
  { 
    email: "ahmadhassan3006i@gmail.com", 
    name: "Ahmad Hassan", 
    role: "Research & Development",
    bio: "Leads formulation research and ingredient optimization studies.",
    expertise: ["Formulation Science", "Ingredient Analysis", "Innovation"]
  },
];

const stats = [
  { label: "Team Members", value: "6", icon: Users },
  { label: "Months of Research", value: "8+", icon: Award },
  { label: "Sustainable Focus", value: "100%", icon: Heart },
  { label: "Natural Ingredients", value: "12+", icon: Leaf },
];

const projectHighlights = [
  { 
    icon: Beaker, 
    title: "Advanced Formulation", 
    description: "Proprietary blend using microencapsulation technology for enhanced stability and skin absorption."
  },
  { 
    icon: Target, 
    title: "Zero-Waste Design", 
    description: "Completely plastic-free packaging with biodegradable materials throughout the product lifecycle."
  },
  { 
    icon: Lightbulb, 
    title: "Thermal Lock Technology", 
    description: "Innovative heat-responsive formulation that activates upon skin contact for optimal delivery."
  },
  { 
    icon: FlaskConical, 
    title: "Lab-Tested Quality", 
    description: "Rigorous testing protocols ensure consistent quality and safety standards across all batches."
  },
];

const skillsRadarData = [
  { skill: "Chemical Eng.", A: 95 },
  { skill: "Formulation", A: 90 },
  { skill: "Process Design", A: 85 },
  { skill: "Economics", A: 80 },
  { skill: "Sustainability", A: 100 },
  { skill: "Research", A: 88 },
];

const projectFocusData = [
  { name: "R&D", value: 30, color: "#be185d" },
  { name: "Manufacturing", value: 25, color: "#f97316" },
  { name: "Quality", value: 20, color: "#3b82f6" },
  { name: "Economics", value: 15, color: "#10b981" },
  { name: "Documentation", value: 10, color: "#8b5cf6" },
];

const Contact = () => {
  return (
    <Layout>
      {/* Hero - Much Bigger */}
      <section className="py-28 lg:py-40 bg-hero-gradient relative overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-10 left-10 w-72 h-72 bg-pink-medium rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          className="absolute bottom-10 right-10 w-96 h-96 bg-rose-accent rounded-full blur-3xl"
        />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block text-pink-deep font-medium text-sm uppercase tracking-widest bg-pink-soft/50 px-6 py-2 rounded-full mb-8"
            >
              ✨ Get In Touch With Us
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground mb-8"
            >
              Meet The <span className="text-gradient">Innovators</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-muted-foreground text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto mb-12"
            >
              We are a passionate team of chemical engineering students from UET, 
              dedicated to revolutionizing sustainable skincare through innovative science and technology.
            </motion.p>

            {/* Stats Row */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-card border border-border"
                >
                  <stat.icon className="w-6 h-6 text-pink-deep mx-auto mb-3" />
                  <p className="text-3xl font-display font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Project Highlights */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Project Highlights
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Key innovations and achievements that set Velour apart in sustainable skincare
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {projectHighlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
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
                  <highlight.icon className="w-7 h-7 text-primary-foreground" />
                </motion.div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {highlight.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Skills & Project Focus Charts */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Team Capabilities
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A comprehensive overview of our team expertise and project allocation
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Skills Radar Chart */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card-gradient rounded-2xl p-8 shadow-elevated border border-border"
            >
              <h3 className="font-display text-xl font-semibold text-foreground mb-6 text-center">
                Team Skills Distribution
              </h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillsRadarData}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis 
                      dataKey="skill" 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                    />
                    <PolarRadiusAxis 
                      angle={30} 
                      domain={[0, 100]}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                    />
                    <Radar
                      name="Skills"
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
                      formatter={(value: number) => [`${value}%`, 'Proficiency']}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Project Focus Pie Chart */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card-gradient rounded-2xl p-8 shadow-elevated border border-border"
            >
              <h3 className="font-display text-xl font-semibold text-foreground mb-6 text-center">
                Project Focus Areas
              </h3>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={projectFocusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {projectFocusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                      formatter={(value: number) => [`${value}%`, '']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4">
                {projectFocusData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground truncate">{item.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section with Progress Bars */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-medium to-rose-accent flex items-center justify-center mx-auto mb-8"
            >
              <Users className="w-10 h-10 text-primary-foreground" />
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              A dedicated group of future chemical engineers combining academic excellence with innovative thinking.
            </p>
          </motion.div>

          {/* Skills/Expertise Graph */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto mb-20"
          >
            <div className="bg-card rounded-3xl p-8 lg:p-10 shadow-elevated border border-border">
              <h3 className="font-display text-2xl font-semibold text-foreground mb-8 text-center">
                Team Expertise Distribution
              </h3>
              <div className="space-y-6">
                {[
                  { skill: "Chemical Engineering", percentage: 95, color: "bg-pink-deep" },
                  { skill: "Product Formulation", percentage: 90, color: "bg-rose-accent" },
                  { skill: "Process Design", percentage: 85, color: "bg-amber-500" },
                  { skill: "Economic Analysis", percentage: 80, color: "bg-emerald-500" },
                  { skill: "Sustainability Focus", percentage: 100, color: "bg-primary" },
                ].map((item, index) => (
                  <motion.div
                    key={item.skill}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-foreground">{item.skill}</span>
                      <motion.span 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        className="text-muted-foreground font-semibold"
                      >
                        {item.percentage}%
                      </motion.span>
                    </div>
                    <div className="h-4 bg-border rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                        className={`h-full ${item.color} rounded-full relative`}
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
              </div>
            </div>
          </motion.div>

          {/* Team Members Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.email}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-card rounded-3xl p-8 shadow-card border border-border hover:shadow-elevated transition-all duration-500"
              >
                <div className="flex items-start gap-4 mb-4">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-medium to-rose-accent flex items-center justify-center flex-shrink-0 group-hover:shadow-lg transition-shadow duration-300"
                  >
                    <GraduationCap className="w-8 h-8 text-primary-foreground" />
                  </motion.div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-sm text-pink-deep font-medium">{member.role}</p>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {member.bio}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {member.expertise.map((skill) => (
                    <span 
                      key={skill}
                      className="text-xs bg-pink-soft/50 text-pink-deep px-2 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-pink-deep transition-colors duration-300 break-all group-hover:text-foreground"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{member.email}</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* University Info with Animation */}
      <section className="py-24 lg:py-32 bg-background relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.05 }}
          viewport={{ once: true }}
          className="absolute inset-0"
        >
          <Globe className="w-[600px] h-[600px] text-pink-deep absolute -right-48 -bottom-48" />
        </motion.div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-28 h-28 rounded-full overflow-hidden bg-white shadow-elevated mx-auto mb-8"
            >
              <img 
                src={uetLogo} 
                alt="University of Engineering and Technology Lahore" 
                className="w-full h-full object-contain p-1"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
            
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8">
              University of Engineering & Technology
            </h2>
            <p className="text-muted-foreground text-xl mb-12 leading-relaxed">
              This project is developed by students from the Department of Chemical Engineering at UET, 
              combining academic rigor with innovative product development.
            </p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-card rounded-3xl p-10 shadow-elevated border border-border"
            >
              <h3 className="font-display text-2xl font-semibold text-foreground mb-6">
                🎯 Project Focus
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                The Velour Lotion Bar project represents a comprehensive exploration of sustainable cosmetics manufacturing, 
                from formulation development to techno-economic analysis and industrial scale-up considerations.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA - Enhanced */}
      <section className="py-28 lg:py-36 bg-gradient-to-br from-pink-soft via-rose-accent/30 to-pink-medium/20 relative overflow-hidden">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-deep rounded-full blur-3xl"
        />
        
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Mail className="w-16 h-16 text-pink-deep mx-auto" />
            </motion.div>
            
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Ready to <span className="text-gradient">Connect</span>?
            </h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              Whether you are interested in our technology, want to collaborate, 
              or have questions about sustainable skincare, we would love to hear from you.
            </p>
            
            <motion.a
              href="mailto:ahmadhassan3006i@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-medium to-rose-accent text-primary-foreground font-semibold px-10 py-5 rounded-2xl shadow-elevated hover:shadow-lg transition-all duration-300 text-lg"
            >
              <Mail className="w-6 h-6" />
              Email Our Team
            </motion.a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;

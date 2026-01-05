import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { HelpCircle, ChevronDown, MessageCircle, Mail } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqCategories = [
  {
    category: "Product Usage",
    questions: [
      {
        question: "How do I use the Velour Lotion Bar?",
        answer: "Simply warm the bar between your hands or apply directly to skin. The body heat activates the formula, releasing the nourishing ingredients. Glide gently over dry areas and massage until absorbed. No need for excessive pressure - a light touch is sufficient."
      },
      {
        question: "How long does one bar last?",
        answer: "With regular daily use, one 50g Velour bar typically lasts 2-3 months - equivalent to 2-3 bottles of traditional lotion. The concentrated formula means a little goes a long way."
      },
      {
        question: "Can I use it on my face?",
        answer: "While Velour is primarily designed for body use, many customers use it on dry facial areas. However, we recommend patch testing first, especially if you have sensitive or acne-prone skin."
      },
      {
        question: "Is it suitable for all skin types?",
        answer: "Yes! Our formula is designed to be gentle and effective for all skin types, including sensitive skin. The natural ingredients are hypoallergenic and free from common irritants."
      },
    ]
  },
  {
    category: "Ingredients & Formulation",
    questions: [
      {
        question: "What is microencapsulation technology?",
        answer: "Microencapsulation is an advanced technique where active ingredients are enclosed in tiny protective capsules. These capsules break upon skin contact, releasing fresh, potent ingredients exactly when and where needed for maximum efficacy."
      },
      {
        question: "Why is the formula anhydrous (water-free)?",
        answer: "Water-free formulations offer several advantages: no need for synthetic preservatives, longer shelf life, more concentrated active ingredients, and reduced carbon footprint from eliminating water transport."
      },
      {
        question: "Are all ingredients natural?",
        answer: "Yes, 100% of our ingredients are derived from natural sources. We never use synthetic fragrances, parabens, sulfates, or artificial preservatives. Every ingredient is carefully selected for both efficacy and safety."
      },
      {
        question: "Is Velour cruelty-free?",
        answer: "Absolutely. We never test on animals and never will. All our ingredients are sourced from suppliers who share our commitment to cruelty-free practices."
      },
    ]
  },
  {
    category: "Sustainability",
    questions: [
      {
        question: "What makes Velour eco-friendly?",
        answer: "Multiple factors: zero plastic packaging, water-free formula reducing transport emissions, biodegradable ingredients, sustainably sourced components, and compostable packaging. We are committed to a circular economy approach."
      },
      {
        question: "How should I dispose of the packaging?",
        answer: "Our packaging is 100% compostable. Simply add it to your home compost or industrial composting facility. It will break down naturally within 90 days under proper composting conditions."
      },
      {
        question: "Do you use palm oil?",
        answer: "No, we deliberately avoid palm oil due to deforestation concerns. Instead, we use sustainable alternatives like shea butter and coconut oil from certified ethical sources."
      },
    ]
  },
  {
    category: "Storage & Shelf Life",
    questions: [
      {
        question: "How should I store my lotion bar?",
        answer: "Store in a cool, dry place away from direct sunlight. Our bars come in a protective tin that is perfect for storage. Avoid leaving in hot environments like cars or sunny windowsills."
      },
      {
        question: "What is the shelf life?",
        answer: "Unopened bars have a shelf life of 24 months. Once opened, we recommend using within 12 months for optimal freshness and efficacy. The anhydrous formula helps maintain stability."
      },
      {
        question: "Will it melt in hot weather?",
        answer: "Our thermal-lock technology gives the bar stability up to 35°C (95°F). In extreme heat, the bar may soften but will resolidify when cooled. This does not affect the product quality or efficacy."
      },
    ]
  },
  {
    category: "Project & Research",
    questions: [
      {
        question: "Who developed Velour?",
        answer: "Velour was developed by a team of Chemical Engineering students at the University of Engineering and Technology (UET) Lahore, Pakistan, as part of their senior year capstone project."
      },
      {
        question: "What research went into this product?",
        answer: "Over 8 months of intensive research covering formulation science, thermal stability analysis, microencapsulation techniques, economic feasibility studies, and sustainability assessments. The project combines academic rigor with practical product development."
      },
      {
        question: "Is this product commercially available?",
        answer: "Velour is currently in the development and testing phase as an academic project. Future commercialization depends on successful completion of all regulatory requirements and securing production partnerships."
      },
    ]
  },
];

const FAQ = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-28 lg:py-40 bg-hero-gradient relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute top-10 right-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl"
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
              className="inline-block text-pink-deep font-medium text-sm uppercase tracking-widest bg-pink-soft/50 px-6 py-2 rounded-full mb-8"
            >
              ❓ Got Questions?
            </motion.span>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-8">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h1>
            
            <p className="text-muted-foreground text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto">
              Everything you need to know about Velour Lotion Bar, from usage tips 
              to our sustainability practices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-medium to-rose-accent flex items-center justify-center">
                    <HelpCircle className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    {category.category}
                  </h2>
                </div>
                
                <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((faq, index) => (
                      <AccordionItem 
                        key={index} 
                        value={`${category.category}-${index}`}
                        className="border-b border-border last:border-0"
                      >
                        <AccordionTrigger className="px-6 py-4 text-left hover:bg-secondary/30 transition-colors">
                          <span className="font-medium text-foreground pr-4">{faq.question}</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4 text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-pink-soft via-rose-accent/20 to-pink-medium/10">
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
              className="w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-medium to-rose-accent flex items-center justify-center mx-auto mb-8"
            >
              <MessageCircle className="w-10 h-10 text-white" />
            </motion.div>
            
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Still Have Questions?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Cannot find the answer you are looking for? Our team is here to help. 
              Reach out and we will get back to you as soon as possible.
            </p>
            
            <motion.a
              href="mailto:ahmadhassan3006i@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-medium to-rose-accent text-white font-semibold px-8 py-4 rounded-2xl shadow-elevated hover:shadow-lg transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              Contact Our Team
            </motion.a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
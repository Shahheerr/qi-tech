"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Bot,
  Code,
  Smartphone,
  Globe,
  ShoppingCart,
  Database,
  CreditCard,
  TrendingUp,
  Palette,
  ArrowRight,
  CheckCircle,
} from "lucide-react"
import { motion } from "framer-motion"
import { PageTransition } from "@/components/page-transition"
import { AnimatedSection } from "@/components/animated-section"
import { staggerContainer, staggerItem, hoverScale, buttonHover } from "@/lib/animations"

const services = [
  {
    icon: Bot,
    title: "AI Agents",
    slug: "ai-agents",
    description:
      "Intelligent automation solutions that learn, adapt, and optimize your business processes with cutting-edge artificial intelligence.",
    features: ["Machine Learning", "Natural Language Processing", "Predictive Analytics", "Process Automation"],
    benefits: ["24/7 Automated Operations", "Reduced Human Error", "Scalable Intelligence", "Cost Efficiency"],
  },
  {
    icon: Code,
    title: "Software Development",
    slug: "software-development",
    description:
      "Custom software solutions built with modern technologies to solve complex business challenges and drive digital transformation.",
    features: ["Full-Stack Development", "API Integration", "Cloud Solutions", "Microservices Architecture"],
    benefits: ["Scalable Solutions", "Modern Tech Stack", "Agile Development", "Ongoing Support"],
  },
  {
    icon: Smartphone,
    title: "Mobile & Desktop Apps",
    slug: "mobile-desktop-apps",
    description:
      "Native and cross-platform applications that deliver exceptional user experiences across all devices and operating systems.",
    features: ["iOS & Android", "Cross-Platform", "Desktop Applications", "Progressive Web Apps"],
    benefits: ["Multi-Platform Reach", "Native Performance", "Offline Capabilities", "App Store Optimization"],
  },
  {
    icon: Globe,
    title: "Websites",
    slug: "websites",
    description:
      "Responsive, fast, and SEO-optimized websites that represent your brand and engage your audience effectively.",
    features: ["Responsive Design", "SEO Optimization", "Performance Focused", "Content Management"],
    benefits: ["Mobile-First Design", "Search Engine Visibility", "Fast Loading Times", "Easy Content Updates"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    slug: "ecommerce-solutions",
    description:
      "Complete online store solutions with secure payment processing, inventory management, and customer analytics.",
    features: ["Payment Integration", "Inventory Management", "Analytics Dashboard", "Multi-Channel Selling"],
    benefits: ["Secure Transactions", "Real-Time Inventory", "Customer Insights", "Revenue Growth"],
  },
  {
    icon: Database,
    title: "Database Management",
    slug: "database-management",
    description:
      "Robust database architecture, optimization, and management services to ensure your data is secure and accessible.",
    features: ["Database Design", "Performance Optimization", "Data Security", "Backup & Recovery"],
    benefits: ["Data Integrity", "High Performance", "Secure Storage", "Disaster Recovery"],
  },
  {
    icon: CreditCard,
    title: "POS Systems",
    slug: "pos-systems",
    description:
      "Modern point-of-sale systems that streamline transactions, manage inventory, and provide real-time business insights.",
    features: ["Transaction Processing", "Inventory Tracking", "Sales Analytics", "Multi-Location Support"],
    benefits: ["Faster Checkouts", "Real-Time Reporting", "Inventory Control", "Business Intelligence"],
  },
  {
    icon: TrendingUp,
    title: "Business Models",
    slug: "business-models",
    description:
      "Strategic business model development and optimization to maximize revenue and operational efficiency.",
    features: ["Strategy Development", "Process Optimization", "Revenue Modeling", "Market Analysis"],
    benefits: ["Increased Profitability", "Operational Efficiency", "Market Advantage", "Growth Planning"],
  },
  {
    icon: Palette,
    title: "Graphic Designing",
    slug: "graphic-designing",
    description:
      "Creative visual solutions including branding, UI/UX design, and marketing materials that captivate your audience.",
    features: ["Brand Identity", "UI/UX Design", "Marketing Materials", "Digital Assets"],
    benefits: ["Brand Recognition", "User Engagement", "Professional Image", "Marketing Impact"],
  },
]

export default function ServicesPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-background">
        <Navbar />

        {/* Hero Section */}
        <section className="pt-24 pb-16 relative overflow-hidden">
          <div className="absolute inset-0 cyber-grid opacity-10"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="text-sm font-medium text-primary font-subheading">OUR SERVICES</span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-heading mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="gradient-text">COMPREHENSIVE</span>
              <br />
              <span className="text-white">TECH SOLUTIONS</span>
            </motion.h1>

            <motion.p
              className="text-lg text-body max-w-3xl mx-auto leading-relaxed font-body mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              From <span className="text-primary">AI-powered automation</span> to{" "}
              <span className="text-secondary">custom software development</span>, we deliver cutting-edge solutions
              that transform businesses and drive innovation.
            </motion.p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {services.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <motion.div key={service.title} variants={staggerItem}>
                    <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                      <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 group hover:neon-glow h-full">
                        <CardHeader className="pb-4">
                          <div className="flex items-center gap-4 mb-4">
                            <motion.div
                              className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors duration-300"
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.6 }}
                            >
                              <IconComponent className="w-6 h-6 text-primary" />
                            </motion.div>
                            <CardTitle className="text-xl font-subheading text-white group-hover:text-primary transition-colors duration-300">
                              {service.title}
                            </CardTitle>
                          </div>
                          <CardDescription className="text-body leading-relaxed font-body">
                            {service.description}
                          </CardDescription>
                        </CardHeader>

                        <CardContent className="pt-0 flex flex-col h-full">
                          {/* Features */}
                          <motion.div
                            className="space-y-2 mb-4"
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                          >
                            <h4 className="text-sm font-subheading text-white mb-2">KEY FEATURES:</h4>
                            {service.features.map((feature, featureIndex) => (
                              <motion.div
                                key={feature}
                                className="flex items-center gap-2"
                                variants={staggerItem}
                                custom={featureIndex}
                              >
                                <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                                  <CheckCircle className="w-3 h-3 text-primary flex-shrink-0" />
                                </motion.div>
                                <span className="text-sm text-body font-body">{feature}</span>
                              </motion.div>
                            ))}
                          </motion.div>

                          {/* Benefits */}
                          <motion.div
                            className="space-y-2 mb-6 flex-grow"
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                          >
                            <h4 className="text-sm font-subheading text-white mb-2">BENEFITS:</h4>
                            {service.benefits.map((benefit, benefitIndex) => (
                              <motion.div
                                key={benefit}
                                className="flex items-center gap-2"
                                variants={staggerItem}
                                custom={benefitIndex}
                              >
                                <motion.div
                                  className="w-1.5 h-1.5 bg-secondary rounded-full flex-shrink-0"
                                  whileHover={{ scale: 1.5 }}
                                  transition={{ duration: 0.2 }}
                                />
                                <span className="text-sm text-body font-body">{benefit}</span>
                              </motion.div>
                            ))}
                          </motion.div>

                          <Link href={`/services/${service.slug}`} className="mt-auto">
                            <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                              <Button
                                variant="ghost"
                                className="w-full text-primary hover:text-primary-foreground hover:bg-primary/20 border border-primary/30 hover:border-primary transition-all duration-300 group/btn font-cta"
                              >
                                LEARN MORE
                                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                              </Button>
                            </motion.div>
                          </Link>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <AnimatedSection className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="glassmorphic rounded-2xl p-8 text-center"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.h2
                className="text-3xl sm:text-4xl font-heading text-white mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                READY TO GET STARTED?
              </motion.h2>
              <motion.p
                className="text-body mb-8 max-w-2xl mx-auto font-body"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Let's discuss how our <span className="text-primary">expert team</span> can help you achieve your
                business goals with our comprehensive tech solutions.
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Link href="/contact">
                  <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow transition-all duration-300 px-8 font-cta"
                    >
                      START YOUR PROJECT
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/portfolio">
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                      borderColor: "rgba(162, 89, 255, 1)",
                      boxShadow: "0 0 20px rgba(162, 89, 255, 0.2)",
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-2 border-secondary/50 text-secondary hover:bg-secondary/10 hover:border-secondary transition-all duration-300 px-8 bg-transparent font-cta"
                    >
                      VIEW OUR WORK
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </AnimatedSection>

        <Footer />
      </main>
    </PageTransition>
  )
}

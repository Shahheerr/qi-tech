"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ExternalLink, Play, ArrowRight, Bot, Code, Smartphone, Globe, ShoppingCart, Database } from "lucide-react"
import { motion } from "framer-motion"
import { PageTransition } from "@/components/page-transition"
import { AnimatedSection } from "@/components/animated-section"
import { staggerContainer, staggerItem, hoverScale, buttonHover } from "@/lib/animations"

const projects = [
  {
    id: "ai-customer-service",
    title: "AI Customer Service Platform",
    slug: "ai-customer-service-platform",
    category: "AI Agents",
    description: "Intelligent chatbot system that handles 10,000+ customer inquiries daily with 95% accuracy.",
    image: "/ai-chatbot-dashboard.png",
    technologies: ["Python", "TensorFlow", "React", "Node.js"],
    demoUrl: "https://demo.example.com",
    hasVideo: true,
    featured: true,
  },
  {
    id: "ecommerce-platform",
    title: "Next-Gen E-commerce Platform",
    slug: "nextgen-ecommerce-platform",
    category: "E-commerce",
    description: "Full-stack e-commerce solution with AI-powered recommendations and real-time analytics.",
    image: "/modern-ecommerce-interface.png",
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
    demoUrl: "https://shop.example.com",
    hasVideo: false,
    featured: true,
  },
  {
    id: "mobile-banking-app",
    title: "Secure Mobile Banking App",
    slug: "secure-mobile-banking-app",
    category: "Mobile Apps",
    description: "Cross-platform banking application with biometric authentication and real-time transactions.",
    image: "/mobile-banking-app.png",
    technologies: ["React Native", "Node.js", "MongoDB", "AWS"],
    demoUrl: null,
    hasVideo: true,
    featured: true,
  },
  {
    id: "inventory-management",
    title: "Smart Inventory Management",
    slug: "smart-inventory-management",
    category: "Software Development",
    description: "AI-powered inventory system with predictive analytics and automated reordering.",
    image: "/inventory-management-dashboard.png",
    technologies: ["Vue.js", "Python", "PostgreSQL", "Docker"],
    demoUrl: "https://inventory.example.com",
    hasVideo: false,
    featured: false,
  },
  {
    id: "restaurant-pos",
    title: "Restaurant POS System",
    slug: "restaurant-pos-system",
    category: "POS Systems",
    description: "Complete point-of-sale solution with kitchen management and customer analytics.",
    image: "/restaurant-pos-system-interface.png",
    technologies: ["React", "Node.js", "MySQL", "Socket.io"],
    demoUrl: "https://pos.example.com",
    hasVideo: true,
    featured: false,
  },
  {
    id: "healthcare-portal",
    title: "Healthcare Management Portal",
    slug: "healthcare-management-portal",
    category: "Software Development",
    description: "Comprehensive healthcare management system with patient records and appointment scheduling.",
    image: "/healthcare-management-dashboard.png",
    technologies: ["Angular", "C#", "SQL Server", "Azure"],
    demoUrl: null,
    hasVideo: false,
    featured: false,
  },
  {
    id: "crypto-trading-bot",
    title: "Crypto Trading Bot",
    slug: "crypto-trading-bot",
    category: "AI Agents",
    description: "Automated cryptocurrency trading bot with machine learning algorithms and risk management.",
    image: "/cryptocurrency-trading-bot-dashboard.png",
    technologies: ["Python", "TensorFlow", "FastAPI", "Redis"],
    demoUrl: "https://crypto-bot.example.com",
    hasVideo: true,
    featured: false,
  },
  {
    id: "real-estate-platform",
    title: "Real Estate Platform",
    slug: "real-estate-platform",
    category: "Websites",
    description: "Modern real estate platform with virtual tours, mortgage calculator, and agent matching.",
    image: "/real-estate-website-interface.png",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Stripe"],
    demoUrl: "https://realestate.example.com",
    hasVideo: false,
    featured: false,
  },
  {
    id: "fitness-tracking-app",
    title: "Fitness Tracking App",
    slug: "fitness-tracking-app",
    category: "Mobile Apps",
    description: "Comprehensive fitness app with workout plans, nutrition tracking, and social features.",
    image: "/fitness-tracking-app.png",
    technologies: ["Flutter", "Firebase", "Node.js", "MongoDB"],
    demoUrl: null,
    hasVideo: true,
    featured: false,
  },
]

const categories = ["All", "AI Agents", "Software Development", "Mobile Apps", "E-commerce", "POS Systems", "Websites"]

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "AI Agents":
      return Bot
    case "Software Development":
      return Code
    case "Mobile Apps":
      return Smartphone
    case "Websites":
      return Globe
    case "E-commerce":
      return ShoppingCart
    case "POS Systems":
      return Database
    default:
      return Code
  }
}

export default function ProjectsPage() {
  const featuredProjects = projects.filter((project) => project.featured)
  const allProjects = projects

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
              <span className="text-sm font-medium text-primary font-subheading">OUR PROJECTS</span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-heading mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="gradient-text">INNOVATIVE</span>
              <br />
              <span className="text-white">SOLUTIONS</span>
              <br />
              <span className="text-primary">IN ACTION</span>
            </motion.h1>

            <motion.p
              className="text-lg text-body max-w-3xl mx-auto leading-relaxed font-body mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Explore our portfolio of <span className="text-primary">cutting-edge projects</span> that showcase our
              expertise in AI, software development, and digital transformation across various industries.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-4 text-sm"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {[
                { text: "100+ Projects Delivered", color: "primary" },
                { text: "50+ Happy Clients", color: "secondary" },
                { text: "99% Success Rate", color: "primary" },
              ].map((badge, index) => (
                <motion.div key={badge.text} variants={staggerItem}>
                  <Badge variant="outline" className={`border-${badge.color}/50 text-${badge.color}`}>
                    {badge.text}
                  </Badge>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-12">
              <motion.h2
                className="text-3xl sm:text-4xl font-heading text-white mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                FEATURED PROJECTS
              </motion.h2>
              <motion.p
                className="text-body font-body max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Highlighting our most impactful and innovative solutions that have transformed businesses.
              </motion.p>
            </AnimatedSection>

            <motion.div
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {featuredProjects.map((project, index) => {
                const IconComponent = getCategoryIcon(project.category)
                return (
                  <motion.div
                    key={project.id}
                    variants={staggerItem}
                    className={index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}
                  >
                    <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                      <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 group hover:neon-glow h-full">
                        <div className="relative overflow-hidden rounded-t-lg">
                          <motion.img
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            className="w-full h-48 lg:h-64 object-cover"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          />
                          {project.hasVideo && (
                            <motion.div
                              className="absolute inset-0 flex items-center justify-center bg-black/50"
                              initial={{ opacity: 0 }}
                              whileHover={{ opacity: 1 }}
                              transition={{ duration: 0.3 }}
                            >
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                <Play className="w-12 h-12 text-white" />
                              </motion.div>
                            </motion.div>
                          )}
                          <motion.div
                            className="absolute top-4 left-4"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                          >
                            <Badge className="bg-primary/90 text-primary-foreground">
                              <IconComponent className="w-3 h-3 mr-1" />
                              {project.category}
                            </Badge>
                          </motion.div>
                          {project.demoUrl && (
                            <motion.div
                              className="absolute top-4 right-4"
                              initial={{ opacity: 0, x: 20 }}
                              whileHover={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <Button size="sm" variant="secondary" asChild>
                                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="w-3 h-3 mr-1" />
                                  Demo
                                </a>
                              </Button>
                            </motion.div>
                          )}
                        </div>

                        <CardHeader>
                          <CardTitle className="text-xl font-subheading text-white group-hover:text-primary transition-colors duration-300">
                            {project.title}
                          </CardTitle>
                          <CardDescription className="text-body font-body">{project.description}</CardDescription>
                        </CardHeader>

                        <CardContent>
                          <motion.div
                            className="flex flex-wrap gap-2 mb-4"
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                          >
                            {project.technologies.map((tech, techIndex) => (
                              <motion.div key={tech} variants={staggerItem} custom={techIndex}>
                                <Badge variant="outline" className="text-xs">
                                  {tech}
                                </Badge>
                              </motion.div>
                            ))}
                          </motion.div>

                          <Link href={`/projects/${project.slug}`}>
                            <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                              <Button
                                variant="ghost"
                                className="w-full text-primary hover:text-primary-foreground hover:bg-primary/20 border border-primary/30 hover:border-primary transition-all duration-300 group/btn font-cta"
                              >
                                VIEW CASE STUDY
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

        {/* All Projects Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-12">
              <motion.h2
                className="text-3xl sm:text-4xl font-heading text-white mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                ALL PROJECTS
              </motion.h2>
              <motion.p
                className="text-body font-body max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Browse through our complete portfolio of successful projects across different industries and
                technologies.
              </motion.p>
            </AnimatedSection>

            {/* Category Filter */}
            <motion.div
              className="flex flex-wrap justify-center gap-2 mb-12"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {categories.map((category, index) => (
                <motion.div key={category} variants={staggerItem} custom={index}>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-primary/30 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-300 font-subheading bg-transparent"
                    >
                      {category}
                    </Button>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {allProjects.map((project, index) => {
                const IconComponent = getCategoryIcon(project.category)
                return (
                  <motion.div key={project.id} variants={staggerItem} custom={index}>
                    <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                      <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 group hover:neon-glow h-full">
                        <div className="relative overflow-hidden rounded-t-lg">
                          <motion.img
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            className="w-full h-48 object-cover"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          />
                          {project.hasVideo && (
                            <motion.div
                              className="absolute inset-0 flex items-center justify-center bg-black/50"
                              initial={{ opacity: 0 }}
                              whileHover={{ opacity: 1 }}
                              transition={{ duration: 0.3 }}
                            >
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                <Play className="w-8 h-8 text-white" />
                              </motion.div>
                            </motion.div>
                          )}
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-primary/90 text-primary-foreground text-xs">
                              <IconComponent className="w-3 h-3 mr-1" />
                              {project.category}
                            </Badge>
                          </div>
                          {project.demoUrl && (
                            <motion.div
                              className="absolute top-4 right-4"
                              initial={{ opacity: 0 }}
                              whileHover={{ opacity: 1 }}
                              transition={{ duration: 0.3 }}
                            >
                              <Button size="sm" variant="secondary" asChild>
                                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="w-3 h-3 mr-1" />
                                  Demo
                                </a>
                              </Button>
                            </motion.div>
                          )}
                        </div>

                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg font-subheading text-white group-hover:text-primary transition-colors duration-300">
                            {project.title}
                          </CardTitle>
                          <CardDescription className="text-body font-body text-sm">
                            {project.description}
                          </CardDescription>
                        </CardHeader>

                        <CardContent>
                          <motion.div
                            className="flex flex-wrap gap-1 mb-4"
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                          >
                            {project.technologies.slice(0, 3).map((tech, techIndex) => (
                              <motion.div key={tech} variants={staggerItem} custom={techIndex}>
                                <Badge variant="outline" className="text-xs">
                                  {tech}
                                </Badge>
                              </motion.div>
                            ))}
                            {project.technologies.length > 3 && (
                              <motion.div variants={staggerItem}>
                                <Badge variant="outline" className="text-xs">
                                  +{project.technologies.length - 3}
                                </Badge>
                              </motion.div>
                            )}
                          </motion.div>

                          <Link href={`/projects/${project.slug}`}>
                            <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="w-full text-primary hover:text-primary-foreground hover:bg-primary/20 border border-primary/30 hover:border-primary transition-all duration-300 group/btn font-cta"
                              >
                                VIEW DETAILS
                                <ArrowRight className="ml-2 w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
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
                READY TO START YOUR PROJECT?
              </motion.h2>
              <motion.p
                className="text-body mb-8 max-w-2xl mx-auto font-body"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Let's create something amazing together. Our <span className="text-primary">expert team</span> is ready
                to bring your vision to life with cutting-edge technology.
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
                <Link href="/services">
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
                      EXPLORE SERVICES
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

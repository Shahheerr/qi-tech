"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ExternalLink, Play, ArrowRight, TrendingUp, Users, Clock, Award, Eye } from "lucide-react"
import { motion } from "framer-motion"
import { PageTransition } from "@/components/page-transition"
import { AnimatedSection } from "@/components/animated-section"
import { staggerContainer, staggerItem, hoverScale, buttonHover } from "@/lib/animations"

const featuredProjects = [
  {
    id: "ai-customer-service",
    title: "AI Customer Service Revolution",
    slug: "ai-customer-service-platform",
    category: "AI Agents",
    client: "Fortune 500 E-commerce",
    description:
      "Transformed customer support with an intelligent AI system that handles 10,000+ daily inquiries with 95% accuracy, reducing response times by 60%.",
    image: "/ai-customer-service-dashboard-with-chat-interface-.png",
    video: true,
    metrics: [
      { label: "Daily Users", value: "10K+" },
      { label: "Accuracy", value: "95%" },
      { label: "Response Time", value: "<2s" },
    ],
    technologies: ["Python", "TensorFlow", "React", "Node.js"],
    demoUrl: "https://demo.example.com",
    featured: true,
  },
  {
    id: "ecommerce-platform",
    title: "Next-Gen E-commerce Platform",
    slug: "nextgen-ecommerce-platform",
    category: "E-commerce",
    client: "Retail Startup",
    description:
      "Built a scalable e-commerce platform with AI-powered recommendations, resulting in 40% increase in conversion rates and $2M+ in additional revenue.",
    image: "/modern-ecommerce-platform-interface-with-product-g.png",
    video: false,
    metrics: [
      { label: "Conversion Rate", value: "+40%" },
      { label: "Revenue Impact", value: "$2M+" },
      { label: "Page Speed", value: "0.8s" },
    ],
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
    demoUrl: "https://shop.example.com",
    featured: true,
  },
  {
    id: "mobile-banking-app",
    title: "Secure Mobile Banking Experience",
    slug: "secure-mobile-banking-app",
    category: "Mobile Apps",
    client: "Regional Bank",
    description:
      "Developed a cross-platform banking app with biometric authentication and real-time transactions, serving 100K+ active users with 99.9% uptime.",
    image: "/mobile-banking-app-interface-with-account-balance-.png",
    video: true,
    metrics: [
      { label: "Active Users", value: "100K+" },
      { label: "Uptime", value: "99.9%" },
      { label: "Security Score", value: "A+" },
    ],
    technologies: ["React Native", "Node.js", "MongoDB", "AWS"],
    demoUrl: null,
    featured: true,
  },
  {
    id: "crypto-trading-bot",
    title: "Intelligent Crypto Trading Bot",
    slug: "crypto-trading-bot",
    category: "AI Agents",
    client: "Investment Firm",
    description:
      "Created an AI-powered trading bot with machine learning algorithms that achieved 23% annual returns while minimizing risk exposure.",
    image: "/cryptocurrency-trading-dashboard-with-charts-and-a.png",
    video: true,
    metrics: [
      { label: "Annual Returns", value: "23%" },
      { label: "Risk Score", value: "Low" },
      { label: "Trades/Day", value: "500+" },
    ],
    technologies: ["Python", "TensorFlow", "FastAPI", "Redis"],
    demoUrl: "https://crypto-bot.example.com",
    featured: false,
  },
  {
    id: "healthcare-portal",
    title: "Healthcare Management System",
    slug: "healthcare-management-portal",
    category: "Software Development",
    client: "Medical Group",
    description:
      "Streamlined healthcare operations with a comprehensive management system, reducing administrative time by 50% and improving patient satisfaction.",
    image: "/healthcare-management-dashboard-with-patient-recor.png",
    video: false,
    metrics: [
      { label: "Time Saved", value: "50%" },
      { label: "Patient Satisfaction", value: "+35%" },
      { label: "Efficiency", value: "2x" },
    ],
    technologies: ["Angular", "C#", "SQL Server", "Azure"],
    demoUrl: null,
    featured: false,
  },
  {
    id: "restaurant-pos",
    title: "Smart Restaurant POS System",
    slug: "restaurant-pos-system",
    category: "POS Systems",
    client: "Restaurant Chain",
    description:
      "Revolutionized restaurant operations with an intelligent POS system featuring kitchen management and real-time analytics across 50+ locations.",
    image: "/restaurant-pos-system-interface-with-menu-items-an.png",
    video: true,
    metrics: [
      { label: "Locations", value: "50+" },
      { label: "Order Speed", value: "+30%" },
      { label: "Revenue Growth", value: "15%" },
    ],
    technologies: ["React", "Node.js", "MySQL", "Socket.io"],
    demoUrl: "https://pos.example.com",
    featured: false,
  },
]

const testimonials = [
  {
    quote:
      "QiTech transformed our customer service with their AI solution. The 95% accuracy rate and instant responses have revolutionized how we interact with our customers.",
    author: "Sarah Johnson",
    role: "CTO",
    company: "TechCorp",
    avatar: "/professional-business-woman-headshot-portrait.png",
  },
  {
    quote:
      "The e-commerce platform they built for us generated over $2M in additional revenue within the first year. Their attention to detail and technical expertise is unmatched.",
    author: "Michael Chen",
    role: "CEO",
    company: "RetailPlus",
    avatar: "/professional-business-man-headshot-portrait.png",
  },
  {
    quote:
      "Working with QiTech was seamless. They delivered our mobile banking app on time and under budget, and it's been running flawlessly with 99.9% uptime.",
    author: "Dr. Emily Rodriguez",
    role: "Head of Digital",
    company: "Community Bank",
    avatar: "/professional-business-woman-doctor-headshot-portra.png",
  },
]

export default function PortfolioPage() {
  const heroProject = featuredProjects[0]
  const showcaseProjects = featuredProjects.slice(1)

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
              <Eye className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary font-subheading">OUR PORTFOLIO</span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-heading mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="gradient-text">INNOVATION</span>
              <br />
              <span className="text-white">IN</span>
              <br />
              <span className="text-primary">ACTION</span>
            </motion.h1>

            <motion.p
              className="text-lg text-body max-w-3xl mx-auto leading-relaxed font-body mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Discover how we've helped businesses transform with{" "}
              <span className="text-primary">AI-powered solutions</span> and cutting-edge technology. Each project
              represents our commitment to innovation and excellence.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-4"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {[
                { text: "100+ Projects Delivered", color: "primary" },
                { text: "50+ Happy Clients", color: "secondary" },
                { text: "$50M+ Revenue Generated", color: "primary" },
              ].map((badge, index) => (
                <motion.div key={badge.text} variants={staggerItem} custom={index}>
                  <Badge variant="outline" className={`border-${badge.color}/50 text-${badge.color}`}>
                    {badge.text}
                  </Badge>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Project Hero */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="glassmorphic rounded-2xl overflow-hidden border border-primary/20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <motion.div
                  className="relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={heroProject.image || "/placeholder.svg"}
                    alt={heroProject.title}
                    className="w-full h-full object-cover min-h-[400px]"
                  />
                  {heroProject.video && (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center bg-black/50 cursor-pointer"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Play className="w-16 h-16 text-white" />
                      </motion.div>
                    </motion.div>
                  )}
                  <motion.div
                    className="absolute top-4 left-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <Badge className="bg-primary/90 text-primary-foreground">{heroProject.category}</Badge>
                  </motion.div>
                  {heroProject.demoUrl && (
                    <motion.div
                      className="absolute top-4 right-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                    >
                      <Button size="sm" variant="secondary" asChild>
                        <a href={heroProject.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Live Demo
                        </a>
                      </Button>
                    </motion.div>
                  )}
                </motion.div>

                <motion.div
                  className="p-8 flex flex-col justify-center"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <motion.div
                    className="mb-4"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <motion.div variants={staggerItem}>
                      <Badge variant="outline" className="text-xs mb-2">
                        {heroProject.client}
                      </Badge>
                    </motion.div>
                    <motion.h2 className="text-3xl sm:text-4xl font-heading text-white mb-4" variants={staggerItem}>
                      {heroProject.title}
                    </motion.h2>
                    <motion.p className="text-body font-body leading-relaxed mb-6" variants={staggerItem}>
                      {heroProject.description}
                    </motion.p>
                  </motion.div>

                  <motion.div
                    className="grid grid-cols-3 gap-4 mb-6"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {heroProject.metrics.map((metric, index) => (
                      <motion.div
                        key={metric.label}
                        className="text-center"
                        variants={staggerItem}
                        custom={index}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="text-xl sm:text-2xl font-heading text-primary mb-1">{metric.value}</div>
                        <div className="text-xs text-body font-body">{metric.label}</div>
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div
                    className="flex flex-wrap gap-2 mb-6"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {heroProject.technologies.map((tech, index) => (
                      <motion.div key={tech} variants={staggerItem} custom={index}>
                        <Badge variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
                  </motion.div>

                  <Link href={`/projects/${heroProject.slug}`}>
                    <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="lg"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground neon-glow transition-all duration-300 group font-cta"
                      >
                        VIEW CASE STUDY
                        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </motion.div>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Project Showcase Grid */}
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
                MORE SUCCESS STORIES
              </motion.h2>
              <motion.p
                className="text-body font-body max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Each project represents a unique challenge solved with innovative technology and creative thinking.
              </motion.p>
            </AnimatedSection>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {showcaseProjects.map((project, index) => (
                <motion.div key={project.id} variants={staggerItem} custom={index}>
                  <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                    <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 group hover:neon-glow overflow-hidden h-full">
                      <div className="relative overflow-hidden">
                        <motion.img
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="w-full h-48 object-cover"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        />
                        {project.video && (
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
                          <Badge className="bg-primary/90 text-primary-foreground text-xs">{project.category}</Badge>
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
                        <Badge variant="outline" className="text-xs mb-2 w-fit">
                          {project.client}
                        </Badge>
                        <CardTitle className="text-lg font-subheading text-white group-hover:text-primary transition-colors duration-300">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="text-body font-body text-sm">{project.description}</CardDescription>
                      </CardHeader>

                      <CardContent>
                        <motion.div
                          className="grid grid-cols-3 gap-2 mb-4"
                          variants={staggerContainer}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true }}
                        >
                          {project.metrics.map((metric, metricIndex) => (
                            <motion.div
                              key={metric.label}
                              className="text-center"
                              variants={staggerItem}
                              custom={metricIndex}
                              whileHover={{ scale: 1.05 }}
                            >
                              <div className="text-sm font-heading text-primary">{metric.value}</div>
                              <div className="text-xs text-body font-body">{metric.label}</div>
                            </motion.div>
                          ))}
                        </motion.div>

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
              ))}
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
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
                CLIENT TESTIMONIALS
              </motion.h2>
              <motion.p
                className="text-body font-body max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Don't just take our word for it. Here's what our clients say about working with QiTech.
              </motion.p>
            </AnimatedSection>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div key={index} variants={staggerItem} custom={index}>
                  <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                    <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 text-center h-full">
                      <CardContent className="p-6">
                        <motion.div
                          className="mb-6"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6 }}
                        >
                          <motion.img
                            src={testimonial.avatar || "/placeholder.svg"}
                            alt={testimonial.author}
                            className="w-16 h-16 rounded-full mx-auto mb-4 border-2 border-primary/20"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          />
                          <blockquote className="text-body font-body italic mb-4">"{testimonial.quote}"</blockquote>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.2 }}
                        >
                          <div className="text-white font-subheading">{testimonial.author}</div>
                          <div className="text-primary text-sm font-body">
                            {testimonial.role}, {testimonial.company}
                          </div>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <AnimatedSection className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="glassmorphic rounded-2xl p-8 text-center"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.h2
                className="text-3xl sm:text-4xl font-heading text-white mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                OUR IMPACT BY THE NUMBERS
              </motion.h2>
              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-8"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {[
                  { icon: TrendingUp, value: "$50M+", label: "Revenue Generated", color: "primary" },
                  { icon: Users, value: "1M+", label: "Users Served", color: "secondary" },
                  { icon: Clock, value: "99.9%", label: "Average Uptime", color: "primary" },
                  { icon: Award, value: "15+", label: "Industry Awards", color: "secondary" },
                ].map((stat, index) => {
                  const IconComponent = stat.icon
                  return (
                    <motion.div key={stat.label} variants={staggerItem} custom={index}>
                      <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                        <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                          <IconComponent className={`w-8 h-8 text-${stat.color} mx-auto mb-4`} />
                        </motion.div>
                        <motion.div
                          className={`text-3xl sm:text-4xl font-heading text-${stat.color} mb-2`}
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.2 }}
                        >
                          {stat.value}
                        </motion.div>
                        <div className="text-sm text-body font-body">{stat.label}</div>
                      </motion.div>
                    </motion.div>
                  )
                })}
              </motion.div>
            </motion.div>
          </div>
        </AnimatedSection>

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
                READY TO CREATE YOUR SUCCESS STORY?
              </motion.h2>
              <motion.p
                className="text-body mb-8 max-w-2xl mx-auto font-body"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Join the ranks of successful companies that have transformed their business with{" "}
                <span className="text-primary">QiTech's innovative solutions</span>.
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
                <Link href="/projects">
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
                      VIEW ALL PROJECTS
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

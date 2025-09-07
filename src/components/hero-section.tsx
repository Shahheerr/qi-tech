"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { staggerContainer, staggerItem, parallaxVariants, buttonHover } from "@/lib/animations"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with cyber grid */}
      <div className="absolute inset-0 cyber-grid opacity-20"></div>

      {/* AI Brain Network Background Image */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center opacity-10"
        variants={parallaxVariants}
        initial="hidden"
        animate="visible"
      >
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Sep%201%2C%202025%2C%2008_48_22%20PM-0ZaCIZQxvOWAnaSSJ7tEHKm9QEPbZk.png"
          alt="AI Brain Network"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background/80"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div className="space-y-8" variants={staggerContainer} initial="hidden" animate="visible">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm"
            variants={staggerItem}
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary font-subheading">The Future is Here</span>
          </motion.div>

          {/* Main Heading */}
          <motion.div className="space-y-4" variants={staggerItem}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading leading-tight">
              <motion.span
                className="gradient-text block"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                QITECH
              </motion.span>
              <motion.span
                className="text-white block"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                THE FUTURE OF
              </motion.span>
              <motion.span
                className="text-primary block"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                INTELLIGENCE
              </motion.span>
            </h1>
          </motion.div>

          {/* Sub-heading */}
          <motion.div className="max-w-3xl mx-auto" variants={staggerItem}>
            <p className="text-lg sm:text-xl text-body leading-relaxed font-body">
              We craft <span className="text-primary font-medium">AI Agents</span>,{" "}
              <span className="text-secondary font-medium">Software</span> &{" "}
              <span className="text-primary font-medium">Digital Solutions</span> for the businesses of tomorrow.
            </p>
          </motion.div>

          {/* Services Preview */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 text-sm text-body font-body"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {[
              "AI Agents",
              "Software Development",
              "Mobile Apps",
              "E-commerce",
              "Database Management",
              "POS Systems",
            ].map((service, index) => (
              <motion.span key={service} className="flex items-center" variants={staggerItem}>
                {service}
                {index < 5 && <span className="ml-4 w-1 h-1 bg-primary rounded-full"></span>}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
            variants={staggerItem}
          >
            <Link href="/contact">
              <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow transition-all duration-300 group px-8 py-3 font-cta"
                >
                  GET STARTED
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </motion.div>
            </Link>

            <Link href="/portfolio">
              <motion.div
                whileHover={{
                  scale: 1.02,
                  borderColor: "rgba(0, 217, 255, 1)",
                  boxShadow: "0 0 20px rgba(0, 217, 255, 0.2)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-primary/50 bg-transparent text-white hover:bg-primary/10 hover:border-primary transition-all duration-300 px-8 py-3 font-cta"
                >
                  SEE OUR WORK
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 max-w-2xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {[
              { number: "100+", label: "Projects Delivered" },
              { number: "50+", label: "Happy Clients" },
              { number: "24/7", label: "Support" },
              { number: "5★", label: "Client Rating" },
            ].map((stat) => (
              <motion.div key={stat.label} className="text-center" variants={staggerItem} whileHover={{ scale: 1.05 }}>
                <div className="text-2xl sm:text-3xl font-heading text-primary">{stat.number}</div>
                <div className="text-sm text-body mt-1 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Floating elements for visual interest */}
      <motion.div
        className="absolute top-1/4 left-10 w-2 h-2 bg-primary rounded-full opacity-60"
        animate={{
          y: [0, -20, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/3 right-16 w-1 h-1 bg-secondary rounded-full opacity-40"
        animate={{
          y: [0, -15, 0],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-primary rounded-full opacity-50"
        animate={{
          y: [0, -10, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-secondary rounded-full opacity-30"
        animate={{
          y: [0, -12, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 3.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />
    </section>
  )
}

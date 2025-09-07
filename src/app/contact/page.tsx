"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Zap, Shield, Users } from "lucide-react"
import { contactMethods, offices, faqs } from "@/lib/contact-data"
import { motion } from "framer-motion"
import { PageTransition } from "@/components/page-transition"
import { AnimatedSection } from "@/components/animated-section"
import { staggerContainer, staggerItem, hoverScale } from "@/lib/animations"

export default function ContactPage() {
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
              <span className="text-sm font-medium text-primary font-subheading">GET IN TOUCH</span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-heading mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="gradient-text">LET'S BUILD</span>
              <br />
              <span className="text-white">SOMETHING</span>
              <br />
              <span className="text-primary">AMAZING</span>
            </motion.h1>

            <motion.p
              className="text-lg text-body max-w-3xl mx-auto leading-relaxed font-body mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Ready to transform your business with <span className="text-primary">AI-powered solutions</span>? Our
              expert team is here to help you innovate, automate, and accelerate your growth.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-4"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {[
                { text: "Free Consultation", color: "primary" },
                { text: "24/7 Support", color: "secondary" },
                { text: "Global Presence", color: "primary" },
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

        {/* Contact Methods */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {contactMethods.map((method, index) => {
                const IconComponent = method.icon
                return (
                  <motion.div key={method.title} variants={staggerItem} custom={index}>
                    <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                      <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 text-center group cursor-pointer h-full">
                        <CardHeader>
                          <motion.div
                            className="mx-auto p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4 group-hover:bg-primary/20 transition-colors duration-300"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            <IconComponent className="w-6 h-6 text-primary" />
                          </motion.div>
                          <CardTitle className="text-lg font-subheading text-white">{method.title}</CardTitle>
                          <CardDescription className="text-body font-body">{method.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <motion.a
                            href={method.href}
                            className="text-primary hover:text-primary/80 transition-colors font-body font-medium"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                          >
                            {method.value}
                          </motion.a>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-12"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Contact Form */}
              <motion.div variants={staggerItem}>
                <motion.h2
                  className="text-3xl sm:text-4xl font-heading text-white mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  START YOUR PROJECT
                </motion.h2>
                <motion.p
                  className="text-body font-body mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Tell us about your project and we'll get back to you within 24 hours with a custom proposal.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <ContactForm />
                </motion.div>
              </motion.div>

              {/* Company Info & Why Choose Us */}
              <motion.div className="space-y-8" variants={staggerItem}>
                <div>
                  <motion.h2
                    className="text-3xl sm:text-4xl font-heading text-white mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    WHY CHOOSE QITECH?
                  </motion.h2>
                  <motion.div
                    className="space-y-4"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {[
                      {
                        icon: Zap,
                        title: "RAPID DEVELOPMENT",
                        description: "Agile methodology ensures fast delivery without compromising quality.",
                      },
                      {
                        icon: Shield,
                        title: "ENTERPRISE SECURITY",
                        description: "Bank-level security standards and compliance with industry regulations.",
                      },
                      {
                        icon: Users,
                        title: "DEDICATED TEAM",
                        description: "Assigned project manager and direct access to our development team.",
                      },
                    ].map((item, index) => {
                      const IconComponent = item.icon
                      return (
                        <motion.div
                          key={item.title}
                          className="flex items-start gap-3"
                          variants={staggerItem}
                          custom={index}
                        >
                          <motion.div whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
                            <IconComponent className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                          </motion.div>
                          <div>
                            <h3 className="text-white font-subheading mb-1">{item.title}</h3>
                            <p className="text-body font-body text-sm">{item.description}</p>
                          </div>
                        </motion.div>
                      )
                    })}
                  </motion.div>
                </div>

                {/* Office Locations */}
                <div>
                  <motion.h3
                    className="text-2xl font-subheading text-white mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    OUR OFFICES
                  </motion.h3>
                  <motion.div
                    className="space-y-4"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {offices.map((office, index) => (
                      <motion.div key={office.city} variants={staggerItem} custom={index}>
                        <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                          <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300">
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <motion.div whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
                                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                                </motion.div>
                                <div>
                                  <h4 className="text-white font-subheading mb-1">
                                    {office.city}, {office.country}
                                  </h4>
                                  <p className="text-body font-body text-sm mb-2">{office.address}</p>
                                  <div className="flex flex-col gap-1 text-xs text-body font-body">
                                    <span>📞 {office.phone}</span>
                                    <span>✉️ {office.email}</span>
                                    <span>🕒 {office.timezone}</span>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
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
                FREQUENTLY ASKED QUESTIONS
              </motion.h2>
              <motion.p
                className="text-body font-body max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Got questions? We've got answers. Here are some common questions about working with QiTech.
              </motion.p>
            </AnimatedSection>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {faqs.map((faq, index) => (
                <motion.div key={index} variants={staggerItem} custom={index}>
                  <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                    <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 h-full">
                      <CardHeader>
                        <CardTitle className="text-lg font-subheading text-white">{faq.question}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-body font-body">{faq.answer}</CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Business Hours */}
        <AnimatedSection className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
              <Card className="glassmorphic border-primary/20 text-center">
                <CardContent className="p-8">
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                    <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
                  </motion.div>
                  <motion.h3
                    className="text-2xl font-subheading text-white mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    BUSINESS HOURS
                  </motion.h3>
                  <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 text-body font-body"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {[
                      {
                        city: "SAN FRANCISCO",
                        hours: [
                          "Monday - Friday: 9:00 AM - 6:00 PM PST",
                          "Saturday: 10:00 AM - 2:00 PM PST",
                          "Sunday: Closed",
                        ],
                      },
                      {
                        city: "LONDON",
                        hours: [
                          "Monday - Friday: 9:00 AM - 5:00 PM GMT",
                          "Saturday: 10:00 AM - 2:00 PM GMT",
                          "Sunday: Closed",
                        ],
                      },
                      {
                        city: "SINGAPORE",
                        hours: [
                          "Monday - Friday: 9:00 AM - 6:00 PM SGT",
                          "Saturday: 10:00 AM - 2:00 PM SGT",
                          "Sunday: Closed",
                        ],
                      },
                    ].map((office, index) => (
                      <motion.div key={office.city} variants={staggerItem} custom={index}>
                        <h4 className="text-white font-subheading mb-2">{office.city}</h4>
                        {office.hours.map((hour, hourIndex) => (
                          <p key={hourIndex}>{hour}</p>
                        ))}
                      </motion.div>
                    ))}
                  </motion.div>
                  <motion.p
                    className="text-primary mt-6 font-body"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    Emergency support available 24/7 for enterprise clients
                  </motion.p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </AnimatedSection>

        <Footer />
      </main>
    </PageTransition>
  )
}

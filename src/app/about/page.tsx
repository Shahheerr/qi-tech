"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Target,
  Eye,
  Heart,
  Users,
  Lightbulb,
  Shield,
  Zap,
  Globe,
  Award,
  Calendar,
  MapPin,
  Linkedin,
  Github,
  Twitter,
} from "lucide-react"
import { motion } from "framer-motion"
import { PageTransition } from "@/components/page-transition"
import { AnimatedSection } from "@/components/animated-section"
import { staggerContainer, staggerItem, hoverScale, buttonHover } from "@/lib/animations"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "We push the boundaries of what's possible with cutting-edge AI and technology solutions.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Every solution we deliver meets the highest standards of security, performance, and reliability.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description: "We work as an extension of your team, understanding your goals and delivering beyond expectations.",
  },
  {
    icon: Zap,
    title: "Agile Excellence",
    description: "Fast, flexible, and efficient development processes that adapt to your changing needs.",
  },
]

const team = [
  {
    name: "Alex Chen",
    role: "CEO & AI Architect",
    bio: "Former Google AI researcher with 10+ years in machine learning and enterprise AI solutions.",
    image: "/team-ceo-alex-chen.png",
    skills: ["AI Strategy", "Machine Learning", "Leadership"],
    social: {
      linkedin: "#",
      github: "#",
      twitter: "#",
    },
  },
  {
    name: "Sarah Rodriguez",
    role: "CTO & Full-Stack Lead",
    bio: "Ex-Microsoft engineer specializing in scalable architectures and cloud-native applications.",
    image: "/team-cto-sarah-rodriguez.png",
    skills: ["System Architecture", "Cloud Computing", "DevOps"],
    social: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Marcus Johnson",
    role: "Head of Design",
    bio: "Award-winning UX/UI designer with expertise in creating intuitive, user-centered digital experiences.",
    image: "/team-design-head-marcus-johnson.png",
    skills: ["UI/UX Design", "Design Systems", "User Research"],
    social: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "Dr. Priya Patel",
    role: "AI Research Director",
    bio: "PhD in Computer Science, published researcher in NLP and computer vision with 50+ papers.",
    image: "/team-ai-director-priya-patel.png",
    skills: ["Deep Learning", "NLP", "Computer Vision"],
    social: {
      linkedin: "#",
      github: "#",
    },
  },
]

const timeline = [
  {
    year: "2020",
    title: "QiTech Founded",
    description: "Started with a vision to democratize AI technology for businesses of all sizes.",
  },
  {
    year: "2021",
    title: "First AI Agent Deployed",
    description: "Successfully launched our first intelligent automation solution for a Fortune 500 client.",
  },
  {
    year: "2022",
    title: "Series A Funding",
    description: "Raised $5M to expand our AI research team and accelerate product development.",
  },
  {
    year: "2023",
    title: "Global Expansion",
    description: "Opened offices in London and Singapore, serving clients across 15 countries.",
  },
  {
    year: "2024",
    title: "AI Innovation Award",
    description: "Recognized as 'Most Innovative AI Company' by TechCrunch for our breakthrough solutions.",
  },
]

const stats = [
  { label: "Projects Delivered", value: "100+" },
  { label: "Happy Clients", value: "50+" },
  { label: "Team Members", value: "25+" },
  { label: "Countries Served", value: "15+" },
]

export default function AboutPage() {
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
              <span className="text-sm font-medium text-primary font-subheading">ABOUT QITECH</span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-heading mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="gradient-text">PIONEERING</span>
              <br />
              <span className="text-white">THE FUTURE OF</span>
              <br />
              <span className="text-primary">INTELLIGENCE</span>
            </motion.h1>

            <motion.p
              className="text-lg text-body max-w-3xl mx-auto leading-relaxed font-body mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              We are <span className="text-primary">QiTech</span> - a forward-thinking software house dedicated to
              transforming businesses through <span className="text-secondary">artificial intelligence</span> and
              cutting-edge technology solutions.
            </motion.p>

            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {stats.map((stat, index) => (
                <motion.div key={stat.label} className="text-center" variants={staggerItem} custom={index}>
                  <motion.div
                    className="text-2xl sm:text-3xl font-heading text-primary mb-2"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-body font-body">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Mission */}
              <motion.div variants={staggerItem}>
                <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                  <Card className="glassmorphic border-primary/20 text-center h-full">
                    <CardHeader>
                      <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                        <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                      </motion.div>
                      <CardTitle className="text-2xl font-subheading text-white">OUR MISSION</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-body font-body leading-relaxed">
                        To democratize artificial intelligence and make cutting-edge technology accessible to businesses
                        worldwide, empowering them to innovate, grow, and thrive in the digital age.
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>

              {/* Vision */}
              <motion.div variants={staggerItem}>
                <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                  <Card className="glassmorphic border-secondary/20 text-center h-full">
                    <CardHeader>
                      <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                        <Eye className="w-12 h-12 text-secondary mx-auto mb-4" />
                      </motion.div>
                      <CardTitle className="text-2xl font-subheading text-white">OUR VISION</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-body font-body leading-relaxed">
                        To be the global leader in AI-powered business solutions, creating a world where intelligent
                        automation enhances human potential and drives sustainable innovation.
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>

              {/* Values */}
              <motion.div variants={staggerItem}>
                <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                  <Card className="glassmorphic border-primary/20 text-center h-full">
                    <CardHeader>
                      <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                        <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                      </motion.div>
                      <CardTitle className="text-2xl font-subheading text-white">OUR VALUES</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-body font-body leading-relaxed">
                        Innovation, integrity, and impact guide everything we do. We believe in building solutions that
                        not only solve problems but create lasting positive change.
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Core Values Grid */}
            <AnimatedSection className="text-center mb-12">
              <motion.h2
                className="text-3xl sm:text-4xl font-heading text-white mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                WHAT DRIVES US
              </motion.h2>
              <motion.p
                className="text-body font-body max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Our core values shape our culture, guide our decisions, and define how we work with our clients.
              </motion.p>
            </AnimatedSection>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {values.map((value, index) => {
                const IconComponent = value.icon
                return (
                  <motion.div key={value.title} variants={staggerItem} custom={index}>
                    <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                      <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 text-center h-full">
                        <CardHeader>
                          <motion.div
                            className="mx-auto p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            <IconComponent className="w-6 h-6 text-primary" />
                          </motion.div>
                          <CardTitle className="text-lg font-subheading text-white">{value.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-body font-body">{value.description}</CardDescription>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        {/* Team Section */}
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
                MEET OUR TEAM
              </motion.h2>
              <motion.p
                className="text-body font-body max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Our diverse team of experts brings together decades of experience in AI, software development, and
                digital innovation.
              </motion.p>
            </AnimatedSection>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {team.map((member, index) => (
                <motion.div key={member.name} variants={staggerItem} custom={index}>
                  <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                    <Card className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 text-center h-full">
                      <CardHeader>
                        <motion.div
                          className="relative mx-auto mb-4"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        >
                          <img
                            src={member.image || "/placeholder.svg"}
                            alt={member.name}
                            className="w-24 h-24 rounded-full mx-auto border-2 border-primary/20"
                          />
                        </motion.div>
                        <CardTitle className="text-xl font-subheading text-white">{member.name}</CardTitle>
                        <Badge className="bg-primary/20 text-primary border-primary/30">{member.role}</Badge>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-body font-body mb-4">{member.bio}</CardDescription>

                        <motion.div
                          className="flex flex-wrap gap-1 justify-center mb-4"
                          variants={staggerContainer}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true }}
                        >
                          {member.skills.map((skill, skillIndex) => (
                            <motion.div key={skill} variants={staggerItem} custom={skillIndex}>
                              <Badge variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            </motion.div>
                          ))}
                        </motion.div>

                        <div className="flex justify-center gap-3">
                          {member.social.linkedin && (
                            <motion.a
                              href={member.social.linkedin}
                              className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-colors duration-300"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Linkedin className="w-4 h-4" />
                            </motion.a>
                          )}
                          {member.social.github && (
                            <motion.a
                              href={member.social.github}
                              className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-colors duration-300"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Github className="w-4 h-4" />
                            </motion.a>
                          )}
                          {member.social.twitter && (
                            <motion.a
                              href={member.social.twitter}
                              className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-colors duration-300"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Twitter className="w-4 h-4" />
                            </motion.a>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Timeline Section */}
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
                OUR JOURNEY
              </motion.h2>
              <motion.p
                className="text-body font-body max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                From a small startup to a global AI solutions provider - here's how we've grown and evolved.
              </motion.p>
            </AnimatedSection>

            <div className="relative">
              {/* Timeline line */}
              <motion.div
                className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-primary via-secondary to-primary"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ originY: 0 }}
              />

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.year}
                    className={`flex items-center ${index % 2 === 0 ? "" : "flex-row-reverse"}`}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                      <motion.div whileHover={hoverScale} whileTap={{ scale: 0.98 }}>
                        <Card className="glassmorphic border-primary/20">
                          <CardHeader>
                            <div className="flex items-center gap-2 mb-2">
                              <Calendar className="w-4 h-4 text-primary" />
                              <Badge className="bg-primary/20 text-primary border-primary/30">{item.year}</Badge>
                            </div>
                            <CardTitle className="text-xl font-subheading text-white">{item.title}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <CardDescription className="text-body font-body">{item.description}</CardDescription>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </div>

                    {/* Timeline dot */}
                    <motion.div
                      className="relative z-10 w-4 h-4 bg-primary rounded-full border-4 border-background"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                      whileHover={{ scale: 1.5 }}
                    />

                    <div className="w-1/2"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Location & Contact Info */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-12"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div variants={staggerItem}>
                <motion.h2
                  className="text-3xl sm:text-4xl font-heading text-white mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  WHERE WE ARE
                </motion.h2>
                <motion.p
                  className="text-body font-body leading-relaxed mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Headquartered in San Francisco with offices around the globe, we're always close to our clients and
                  the latest technology trends.
                </motion.p>

                <motion.div
                  className="space-y-6"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <motion.div className="flex items-start gap-4" variants={staggerItem}>
                    <motion.div whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
                      <MapPin className="w-6 h-6 text-primary mt-1" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-subheading text-white mb-2">HEADQUARTERS</h3>
                      <p className="text-body font-body">
                        123 Innovation Drive
                        <br />
                        San Francisco, CA 94105
                        <br />
                        United States
                      </p>
                    </div>
                  </motion.div>

                  <motion.div className="flex items-start gap-4" variants={staggerItem}>
                    <motion.div whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
                      <Globe className="w-6 h-6 text-secondary mt-1" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-subheading text-white mb-2">GLOBAL OFFICES</h3>
                      <p className="text-body font-body">
                        London, UK • Singapore • Toronto, CA
                        <br />
                        Serving clients in 15+ countries worldwide
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>

              <motion.div variants={staggerItem}>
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
                      icon: Award,
                      title: "Proven Expertise:",
                      description: "100+ successful projects across diverse industries",
                    },
                    {
                      icon: Zap,
                      title: "Cutting-Edge Technology:",
                      description: "Always using the latest AI and development frameworks",
                    },
                    {
                      icon: Users,
                      title: "Dedicated Partnership:",
                      description: "We work as an extension of your team",
                    },
                    {
                      icon: Shield,
                      title: "Enterprise Security:",
                      description: "Bank-level security and compliance standards",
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
                        <p className="text-body font-body">
                          <span className="text-white font-medium">{item.title}</span> {item.description}
                        </p>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </motion.div>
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
                READY TO WORK WITH US?
              </motion.h2>
              <motion.p
                className="text-body mb-8 max-w-2xl mx-auto font-body"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Join the <span className="text-primary">50+ companies</span> that trust QiTech to deliver innovative AI
                and technology solutions.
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
                      GET IN TOUCH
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

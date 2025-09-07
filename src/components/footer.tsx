"use client"

import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram, ArrowUp } from "lucide-react"
import Link from "next/link"

const footerLinks = {
  services: [
    { name: "AI Agents", href: "/services/ai-agents" },
    { name: "Software Development", href: "/services/software-development" },
    { name: "Mobile Apps", href: "/services/mobile-desktop-apps" },
    { name: "E-commerce", href: "/services/ecommerce-solutions" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/about" },
    { name: "Careers", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  resources: [
    { name: "Blog", href: "/blog" },
    { name: "Case Studies", href: "/projects" },
    { name: "Documentation", href: "/docs" },
    { name: "Support", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
}

const socialLinks = [
  { name: "GitHub", icon: Github, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
]

const contactInfo = [
  { icon: Mail, text: "hello@qitech.com", href: "mailto:hello@qitech.com" },
  { icon: Phone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
  { icon: MapPin, text: "San Francisco, CA", href: "#" },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative bg-background border-t border-border/30">
      {/* Background elements */}
      <div className="absolute inset-0 cyber-grid opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <span className="text-2xl font-heading text-white neon-glow">
                  QI<span className="text-primary">TECH</span>
                </span>
              </div>
              <p className="text-body mb-6 leading-relaxed font-body">
                Crafting the future with <span className="text-primary">AI-powered solutions</span> and cutting-edge
                technology. Transform your business with our expert development team.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                {contactInfo.map((contact) => {
                  const IconComponent = contact.icon
                  return (
                    <a
                      key={contact.text}
                      href={contact.href}
                      className="flex items-center gap-3 text-body hover:text-primary transition-colors duration-300 font-body"
                    >
                      <IconComponent className="w-4 h-4" />
                      <span className="text-sm">{contact.text}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-white font-subheading mb-4">SERVICES</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-body hover:text-primary transition-colors duration-300 text-sm font-body"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-subheading mb-4">COMPANY</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-body hover:text-primary transition-colors duration-300 text-sm font-body"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-white font-subheading mb-4">RESOURCES</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-body hover:text-primary transition-colors duration-300 text-sm font-body"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter & Social */}
            <div>
              <h3 className="text-white font-subheading mb-4">STAY CONNECTED</h3>
              <p className="text-body text-sm mb-4 font-body">Get the latest updates on AI and tech innovations.</p>

              {/* Newsletter Signup */}
              <div className="flex flex-col gap-2 mb-6">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-3 py-2 bg-input border border-border/50 rounded-md text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 font-body"
                />
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-cta">
                  SUBSCRIBE
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 hover:text-white transition-all duration-300 group"
                      aria-label={social.name}
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/30 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6">
              <p className="text-body text-sm font-body">© 2024 QiTech. All rights reserved.</p>
              <div className="flex gap-6">
                {footerLinks.legal.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-body hover:text-primary transition-colors duration-300 text-sm font-body"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Back to Top */}
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="text-body hover:text-primary border border-primary/30 hover:border-primary transition-all duration-300 font-cta"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              BACK TO TOP
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}

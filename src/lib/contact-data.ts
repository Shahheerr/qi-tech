import { Mail, Phone, MessageSquare, Calendar } from "lucide-react"

export const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Get in touch via email",
    value: "hello@qitech.com",
    href: "mailto:hello@qitech.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak with our team",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with us online",
    value: "Available 24/7",
    href: "#",
  },
  {
    icon: Calendar,
    title: "Book a Call",
    description: "Schedule a consultation",
    value: "Free 30-min session",
    href: "#",
  },
]

export const offices = [
  {
    city: "San Francisco",
    country: "United States",
    address: "123 Innovation Drive, San Francisco, CA 94105",
    phone: "+1 (555) 123-4567",
    email: "sf@qitech.com",
    timezone: "PST (UTC-8)",
  },
  {
    city: "London",
    country: "United Kingdom",
    address: "45 Tech Square, London EC2A 4DN",
    phone: "+44 20 7123 4567",
    email: "london@qitech.com",
    timezone: "GMT (UTC+0)",
  },
  {
    city: "Singapore",
    country: "Singapore",
    address: "88 Marina Bay, Singapore 018956",
    phone: "+65 6123 4567",
    email: "singapore@qitech.com",
    timezone: "SGT (UTC+8)",
  },
]

export const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on complexity, but most projects range from 2-6 months. We provide detailed timelines during our initial consultation.",
  },
  {
    question: "Do you work with startups or only enterprise clients?",
    answer:
      "We work with businesses of all sizes, from innovative startups to Fortune 500 companies. Our solutions are scalable to meet your specific needs.",
  },
  {
    question: "What's included in your AI consultation?",
    answer:
      "Our free 30-minute consultation includes AI readiness assessment, solution recommendations, timeline estimates, and a custom proposal for your project.",
  },
  {
    question: "Do you provide ongoing support after project completion?",
    answer:
      "Yes, we offer comprehensive support packages including maintenance, updates, monitoring, and feature enhancements to ensure your solution continues to perform optimally.",
  },
]

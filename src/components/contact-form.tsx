"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send, CheckCircle } from "lucide-react"

interface FormData {
  name: string
  email: string
  company: string
  phone: string
  service: string
  budget: string
  message: string
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        service: "",
        budget: "",
        message: "",
      })
    }, 3000)
  }

  return (
    <Card className="glassmorphic border-primary/20">
      <CardContent className="p-6">
        {isSubmitted ? (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-subheading text-white mb-2">MESSAGE SENT!</h3>
            <p className="text-body font-body">Thank you for reaching out. We'll get back to you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-white font-subheading">
                  FULL NAME *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="mt-2 bg-input border-border/50 text-white placeholder:text-muted-foreground focus:border-primary font-body"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-white font-subheading">
                  EMAIL ADDRESS *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="mt-2 bg-input border-border/50 text-white placeholder:text-muted-foreground focus:border-primary font-body"
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company" className="text-white font-subheading">
                  COMPANY NAME
                </Label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="mt-2 bg-input border-border/50 text-white placeholder:text-muted-foreground focus:border-primary font-body"
                  placeholder="Your Company"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-white font-subheading">
                  PHONE NUMBER
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="mt-2 bg-input border-border/50 text-white placeholder:text-muted-foreground focus:border-primary font-body"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="service" className="text-white font-subheading">
                  SERVICE INTERESTED IN
                </Label>
                <Select onValueChange={(value) => handleSelectChange("service", value)}>
                  <SelectTrigger className="mt-2 bg-input border-border/50 text-white focus:border-primary font-body">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ai-agents">AI Agents</SelectItem>
                    <SelectItem value="software-development">Software Development</SelectItem>
                    <SelectItem value="mobile-apps">Mobile & Desktop Apps</SelectItem>
                    <SelectItem value="websites">Websites</SelectItem>
                    <SelectItem value="ecommerce">E-commerce Solutions</SelectItem>
                    <SelectItem value="database">Database Management</SelectItem>
                    <SelectItem value="pos">POS Systems</SelectItem>
                    <SelectItem value="business-models">Business Models</SelectItem>
                    <SelectItem value="graphic-design">Graphic Designing</SelectItem>
                    <SelectItem value="consultation">Consultation Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="budget" className="text-white font-subheading">
                  PROJECT BUDGET
                </Label>
                <Select onValueChange={(value) => handleSelectChange("budget", value)}>
                  <SelectTrigger className="mt-2 bg-input border-border/50 text-white focus:border-primary font-body">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-10k">Under $10,000</SelectItem>
                    <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                    <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                    <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                    <SelectItem value="over-100k">Over $100,000</SelectItem>
                    <SelectItem value="discuss">Let's Discuss</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="message" className="text-white font-subheading">
                PROJECT DETAILS *
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                className="mt-2 bg-input border-border/50 text-white placeholder:text-muted-foreground focus:border-primary font-body"
                placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground neon-glow transition-all duration-300 font-cta"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  SENDING...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  SEND MESSAGE
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}

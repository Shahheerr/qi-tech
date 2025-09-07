import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Play, CheckCircle, TrendingUp, Users, Clock, Shield } from "lucide-react"

const projectStats = [
  { icon: Users, label: "Daily Users", value: "10,000+" },
  { icon: TrendingUp, label: "Accuracy Rate", value: "95%" },
  { icon: Clock, label: "Response Time", value: "<2s" },
  { icon: Shield, label: "Uptime", value: "99.9%" },
]

const features = [
  "Natural Language Processing",
  "Multi-language Support",
  "Sentiment Analysis",
  "Automated Ticket Routing",
  "Real-time Analytics",
  "Integration APIs",
  "Custom Training Models",
  "24/7 Monitoring",
]

const challenges = [
  {
    title: "High Volume Management",
    description: "Handle thousands of simultaneous customer inquiries without performance degradation.",
  },
  {
    title: "Context Understanding",
    description: "Maintain conversation context across multiple interactions and complex queries.",
  },
  {
    title: "Integration Complexity",
    description: "Seamlessly integrate with existing CRM, ticketing, and knowledge base systems.",
  },
]

const solutions = [
  {
    title: "Scalable Architecture",
    description: "Implemented microservices architecture with auto-scaling capabilities to handle traffic spikes.",
  },
  {
    title: "Advanced NLP Models",
    description: "Deployed state-of-the-art transformer models fine-tuned for customer service scenarios.",
  },
  {
    title: "API-First Design",
    description: "Built comprehensive APIs for seamless integration with any existing business systems.",
  },
]

export default function AICustomerServiceProjectPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-8 font-body"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-primary/90 text-primary-foreground mb-4">AI Agents</Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading mb-6">
                <span className="gradient-text">AI CUSTOMER</span>
                <br />
                <span className="text-white">SERVICE</span>
                <br />
                <span className="text-primary">PLATFORM</span>
              </h1>

              <p className="text-lg text-body leading-relaxed font-body mb-8">
                An intelligent chatbot system that revolutionized customer support by handling{" "}
                <span className="text-primary">10,000+ daily inquiries</span> with 95% accuracy, reducing response times
                and improving customer satisfaction.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {["Python", "TensorFlow", "React", "Node.js", "PostgreSQL", "Redis"].map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow transition-all duration-300 px-8 font-cta"
                  asChild
                >
                  <a href="https://demo.example.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    VIEW LIVE DEMO
                  </a>
                </Button>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-secondary/50 text-secondary hover:bg-secondary/10 hover:border-secondary transition-all duration-300 px-8 bg-transparent font-cta"
                  >
                    DISCUSS YOUR PROJECT
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="glassmorphic rounded-2xl p-2 border border-primary/20">
                <img
                  src="/ai-chatbot-interface-dashboard-with-conversation-f.png"
                  alt="AI Customer Service Platform Interface"
                  className="w-full h-auto rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg cursor-pointer">
                  <Play className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {projectStats.map((stat) => {
              const IconComponent = stat.icon
              return (
                <div key={stat.label} className="text-center">
                  <div className="glassmorphic rounded-lg p-6 border border-primary/20">
                    <IconComponent className="w-8 h-8 text-primary mx-auto mb-4" />
                    <div className="text-2xl sm:text-3xl font-heading text-primary mb-2">{stat.value}</div>
                    <div className="text-sm text-body font-body">{stat.label}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading text-white mb-6">PROJECT OVERVIEW</h2>
              <p className="text-body font-body leading-relaxed mb-6">
                Our client, a major e-commerce company, was struggling with overwhelming customer support volumes. Their
                human agents were handling over 8,000 inquiries daily, leading to long wait times and decreased customer
                satisfaction.
              </p>
              <p className="text-body font-body leading-relaxed mb-6">
                We developed an AI-powered customer service platform that uses advanced natural language processing to
                understand customer queries, provide accurate responses, and seamlessly escalate complex issues to human
                agents when needed.
              </p>
              <p className="text-body font-body leading-relaxed">
                The result was a <span className="text-primary">60% reduction in response time</span> and a{" "}
                <span className="text-secondary">40% increase in customer satisfaction scores</span>.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-subheading text-white mb-6">KEY FEATURES</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-body font-body">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading text-white mb-4">CHALLENGES & SOLUTIONS</h2>
            <p className="text-body font-body max-w-2xl mx-auto">
              Every great project comes with unique challenges. Here's how we tackled them.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-subheading text-white mb-6">CHALLENGES</h3>
              <div className="space-y-6">
                {challenges.map((challenge, index) => (
                  <Card key={challenge.title} className="glassmorphic border-border/50">
                    <CardHeader>
                      <CardTitle className="text-lg font-subheading text-white">{challenge.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-body font-body">{challenge.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-subheading text-white mb-6">SOLUTIONS</h3>
              <div className="space-y-6">
                {solutions.map((solution, index) => (
                  <Card key={solution.title} className="glassmorphic border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-lg font-subheading text-primary">{solution.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-body font-body">{solution.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glassmorphic rounded-2xl p-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-heading text-white mb-4">READY FOR YOUR AI TRANSFORMATION?</h2>
            <p className="text-body mb-8 max-w-2xl mx-auto font-body">
              Let's discuss how we can build a similar <span className="text-primary">AI-powered solution</span> for
              your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow transition-all duration-300 px-8 font-cta"
                >
                  START YOUR PROJECT
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-secondary/50 text-secondary hover:bg-secondary/10 hover:border-secondary transition-all duration-300 px-8 bg-transparent font-cta"
                >
                  VIEW MORE PROJECTS
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

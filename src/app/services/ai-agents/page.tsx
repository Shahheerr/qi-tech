import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Bot, ArrowLeft, CheckCircle, Zap, Brain, Target, Shield } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Advanced ML algorithms that learn from your data and improve over time.",
  },
  {
    icon: Zap,
    title: "Process Automation",
    description: "Automate repetitive tasks and workflows to increase efficiency.",
  },
  {
    icon: Target,
    title: "Predictive Analytics",
    description: "Forecast trends and make data-driven decisions with AI insights.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security with 99.9% uptime guarantee.",
  },
]

const benefits = [
  "24/7 Automated Operations",
  "Reduced Human Error by 95%",
  "Scalable Intelligence",
  "Cost Reduction up to 60%",
  "Real-time Decision Making",
  "Seamless Integration",
]

const useCases = [
  {
    title: "Customer Service Automation",
    description: "AI chatbots that handle customer inquiries, process orders, and provide 24/7 support.",
  },
  {
    title: "Data Analysis & Reporting",
    description: "Automated data processing, pattern recognition, and intelligent reporting systems.",
  },
  {
    title: "Inventory Management",
    description: "Smart inventory tracking, demand forecasting, and automated reordering systems.",
  },
  {
    title: "Quality Assurance",
    description: "AI-powered quality control systems that detect defects and ensure standards.",
  },
]

export default function AIAgentsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-8 font-body"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-6">
                <Bot className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary font-subheading">AI AGENTS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading mb-6">
                <span className="gradient-text">INTELLIGENT</span>
                <br />
                <span className="text-white">AUTOMATION</span>
                <br />
                <span className="text-primary">SOLUTIONS</span>
              </h1>

              <p className="text-lg text-body leading-relaxed font-body mb-8">
                Transform your business with <span className="text-primary">AI-powered agents</span> that learn, adapt,
                and optimize your processes automatically. Our intelligent automation solutions work 24/7 to drive
                efficiency and growth.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow transition-all duration-300 px-8 font-cta"
                  >
                    GET STARTED
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-secondary/50 text-secondary hover:bg-secondary/10 hover:border-secondary transition-all duration-300 px-8 bg-transparent font-cta"
                  >
                    VIEW EXAMPLES
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="glassmorphic rounded-2xl p-8 border border-primary/20">
                <Bot className="w-16 h-16 text-primary mb-4 mx-auto" />
                <div className="text-center">
                  <h3 className="text-xl font-subheading text-white mb-2">AI AGENT CAPABILITIES</h3>
                  <div className="space-y-2">
                    {benefits.slice(0, 4).map((benefit) => (
                      <div key={benefit} className="flex items-center gap-2 justify-center">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span className="text-sm text-body font-body">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading text-white mb-4">CORE FEATURES</h2>
            <p className="text-body font-body max-w-2xl mx-auto">
              Our AI agents come equipped with advanced capabilities designed to revolutionize your business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const IconComponent = feature.icon
              return (
                <Card
                  key={feature.title}
                  className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300 text-center"
                >
                  <CardHeader>
                    <div className="mx-auto p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg font-subheading text-white">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-body font-body">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading text-white mb-4">USE CASES</h2>
            <p className="text-body font-body max-w-2xl mx-auto">
              Discover how AI agents can transform different aspects of your business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <Card
                key={useCase.title}
                className="glassmorphic border-border/50 hover:border-primary/50 transition-all duration-300"
              >
                <CardHeader>
                  <CardTitle className="text-xl font-subheading text-white">{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-body font-body leading-relaxed">
                    {useCase.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glassmorphic rounded-2xl p-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-heading text-white mb-4">READY TO DEPLOY AI AGENTS?</h2>
            <p className="text-body mb-8 max-w-2xl mx-auto font-body">
              Let's discuss how our <span className="text-primary">AI automation solutions</span> can transform your
              business operations and drive unprecedented growth.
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
              <Link href="/services">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-secondary/50 text-secondary hover:bg-secondary/10 hover:border-secondary transition-all duration-300 px-8 bg-transparent font-cta"
                >
                  EXPLORE OTHER SERVICES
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

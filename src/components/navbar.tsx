"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { slideInFromTop, staggerContainer, staggerItem } from "@/lib/animations"

const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <motion.nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "glassmorphic backdrop-blur-md bg-background/80" : "bg-transparent",
      )}
      variants={slideInFromTop}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-heading text-white neon-glow">
                QI<span className="text-primary">TECH</span>
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <motion.div
              className="ml-10 flex items-baseline space-x-8"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {navItems.map((item, index) => (
                <motion.div key={item.name} variants={staggerItem}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative px-3 py-2 text-sm font-subheading transition-all duration-300 group",
                      isActive(item.href) ? "text-primary" : "text-muted-foreground hover:text-white",
                    )}
                  >
                    {item.name}
                    <span
                      className={cn(
                        "absolute bottom-0 left-0 h-0.5 gradient-blue-purple transition-all duration-300",
                        isActive(item.href) ? "w-full" : "w-0 group-hover:w-full",
                      )}
                    ></span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* CTA Buttons */}
          <motion.div
            className="hidden md:flex items-center space-x-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/portfolio">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-white border border-primary/30 hover:border-primary transition-all duration-300 font-cta"
                >
                  SEE OUR WORK
                </Button>
              </motion.div>
            </Link>
            <Link href="/contact">
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(0, 217, 255, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow transition-all duration-300 font-cta">
                  GET STARTED
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Mobile menu button */}
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:text-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden glassmorphic"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <motion.div
              className="px-2 pt-2 pb-3 space-y-1"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {navItems.map((item) => (
                <motion.div key={item.name} variants={staggerItem}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block px-3 py-2 text-base font-subheading transition-colors duration-300",
                      isActive(item.href)
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-white hover:bg-white/5",
                    )}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div className="flex flex-col space-y-2 px-3 pt-4" variants={staggerItem}>
                <Link href="/portfolio">
                  <Button
                    variant="ghost"
                    className="text-muted-foreground hover:text-white border border-primary/30 hover:border-primary w-full font-cta"
                  >
                    SEE OUR WORK
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-full font-cta">
                    GET STARTED
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

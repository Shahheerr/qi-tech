"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { fadeInUp, viewportOptions } from "@/lib/animations"

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  variants?: any
  delay?: number
}

export function AnimatedSection({ children, className = "", variants = fadeInUp, delay = 0 }: AnimatedSectionProps) {
  const customVariants =
    delay > 0
      ? {
          ...variants,
          visible: {
            ...variants.visible,
            transition: {
              ...variants.visible.transition,
              delay,
            },
          },
        }
      : variants

  return (
    <motion.div
      className={className}
      variants={customVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
    >
      {children}
    </motion.div>
  )
}

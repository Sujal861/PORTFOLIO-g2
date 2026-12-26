"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const TAGS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
}

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: keyof typeof TAGS
}

export function Reveal({ children, className, delay = 0, y = 24, as = "div" }: RevealProps) {
  const reduceMotion = useReducedMotion()
  const Tag = TAGS[as] as typeof motion.div

  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

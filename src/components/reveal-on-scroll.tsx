"use client"

import * as React from "react"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface RevealOnScrollProps {
  children: React.ReactNode
  animation?: "fade-in" | "slide-up" | "slide-left" | "slide-right" | "zoom-in"
  delay?: number
  duration?: number
}

export function RevealOnScroll({
  children,
  animation = "slide-up",
  delay = 0,
  duration = 0.8
}: RevealOnScrollProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    let fromProps = {}
    
    switch (animation) {
      case "fade-in":
        fromProps = { opacity: 0 }
        break
      case "slide-up":
        fromProps = { opacity: 0, y: 50 }
        break
      case "slide-left":
        fromProps = { opacity: 0, x: -50 }
        break
      case "slide-right":
        fromProps = { opacity: 0, x: 50 }
        break
      case "zoom-in":
        fromProps = { opacity: 0, scale: 0.8 }
        break
    }

    gsap.from(element, {
      ...fromProps,
      duration,
      delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    })
  }, [animation, delay, duration])

  return <div ref={elementRef}>{children}</div>
}

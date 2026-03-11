"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useTheme } from "next-themes"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const { scrollY } = useScroll()
  const { resolvedTheme } = useTheme()

  const backgroundColor = useTransform(
    scrollY,
    [0, 60],
    [
      "rgba(0,0,0,0)",
      resolvedTheme === "dark" ? "rgba(0,0,0,0.7)" : "rgba(255,255,255,0.85)"
    ]
  )

  const navLinks = [
    { name: "About",    href: "#about"    },
    { name: "Skills",   href: "#skills"   },
    { name: "Projects", href: "#projects" },
    { name: "Blog",     href: "#blog"     },
    { name: "Contact",  href: "#contact"  },
  ]

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-transparent"
        style={{
          backgroundColor,
          borderBottomColor: useTransform(scrollY, [0, 60], ["rgba(255,255,255,0)", "rgba(255,255,255,0.08)"])
        }}
      >
        <div className="container-wide h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform group">
            <div className="w-10 h-10 rounded-xl bg-premium-gradient flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/30 group-hover:rotate-6 transition-transform">
              V
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tighter text-gradient">
                VISHAL.MAURYA
              </span>
              <span className="text-[9px] font-black tracking-[0.25em] text-muted-foreground uppercase">
                Portfolio <span className="text-primary">Premium</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-xs font-black uppercase tracking-widest">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-primary transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-premium-gradient rounded-full group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <ThemeToggle />
            <Button asChild className="hidden sm:inline-flex rounded-full px-6 h-10 bg-premium-gradient hover:opacity-90 text-white font-bold uppercase tracking-widest text-xs border-0 shadow-lg shadow-primary/20">
              <Link href="#contact">Hire Me</Link>
            </Button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 glass rounded-full flex items-center justify-center text-primary border border-white/20"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ ease: "easeOut", duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/96 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center p-8"
          >
            <div className="flex flex-col items-center gap-8 text-2xl font-black uppercase tracking-[0.15em]">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Button asChild className="rounded-full px-12 h-14 w-full bg-premium-gradient text-white font-bold border-0 mt-4">
                <Link href="#contact" onClick={() => setIsOpen(false)}>Hire Me</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

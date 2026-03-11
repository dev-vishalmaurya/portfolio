"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Typewriter } from "./typewriter"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import { personalData } from "@/lib/data"

export function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center section-padding overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] animate-pulse delay-1000 pointer-events-none" />

      <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left — Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/20 text-xs font-black tracking-widest uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Available for New Projects
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight">
            Hi, I&apos;m <br />
            <span className="text-gradient">Vishal</span>
          </h1>

          <div className="flex items-center gap-3 text-2xl md:text-3xl font-bold opacity-80">
            <span>I am a</span>
            <Typewriter words={personalData.roles} />
          </div>

          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            {personalData.summary}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button size="lg" className="rounded-full px-10 h-14 bg-premium-gradient hover:opacity-90 text-white shadow-2xl shadow-primary/30 text-base font-bold border-0">
              <Link href="#projects" className="flex items-center gap-3">
                Explore My Work <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-10 h-14 glass border-white/20 hover:border-primary/50 group text-base font-bold">
              <Link href="/resume.pdf" target="_blank" className="flex items-center gap-3">
                Download CV <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform text-primary" />
              </Link>
            </Button>
          </div>

          <div className="flex gap-5 pt-2 text-muted-foreground">
            <Link href={personalData.socialLinks.github} target="_blank" className="hover:text-primary transition-all hover:scale-125 hover:-translate-y-1">
              <Github className="w-6 h-6" />
            </Link>
            <Link href={personalData.socialLinks.linkedin} target="_blank" className="hover:text-primary transition-all hover:scale-125 hover:-translate-y-1">
              <Linkedin className="w-6 h-6" />
            </Link>
            <Link href={`mailto:${personalData.email}`} className="hover:text-primary transition-all hover:scale-125 hover:-translate-y-1">
              <Mail className="w-6 h-6" />
            </Link>
          </div>
        </motion.div>

        {/* Right — Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: "spring", bounce: 0.35 }}
          className="relative"
        >
          <div className="relative aspect-square max-w-[480px] mx-auto lg:ml-auto group">
            {/* Glow backdrops */}
            <div className="absolute inset-0 bg-premium-gradient rounded-[2.5rem] blur-3xl opacity-20 group-hover:opacity-35 transition-opacity duration-700 animate-pulse" />
            <div className="absolute -inset-px bg-premium-gradient rounded-[2.6rem] opacity-10 group-hover:opacity-20 transition-opacity duration-700" />

            {/* Card */}
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden glass border-white/20 group-hover:border-primary/40 transition-colors duration-700 p-3 shadow-2xl">
              <div className="w-full h-full rounded-[2rem] overflow-hidden relative bg-neutral-950">
                {/* Developer avatar */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 group-hover:scale-105 transition-transform duration-1000">
                  <span className="text-[10rem] select-none drop-shadow-2xl">👨‍💻</span>
                </div>

                {/* Name overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/60 to-transparent">
                  <p className="text-xs font-black tracking-[0.3em] uppercase mb-1 text-gradient">{personalData.title}</p>
                  <h2 className="text-3xl font-black tracking-tight text-white">{personalData.name}</h2>
                </div>
              </div>
            </div>

            {/* Floating badge — experience */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 w-28 h-28 glass rounded-3xl flex flex-col items-center justify-center border-white/20 shadow-2xl backdrop-blur-3xl"
            >
              <div className="text-3xl font-black text-gradient mb-0.5">2+</div>
              <div className="text-[10px] font-black uppercase tracking-widest opacity-60 text-center leading-tight">Years<br/>Exp</div>
            </motion.div>

            {/* Floating badge — stack */}
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-8 px-6 py-4 glass rounded-2xl flex items-center gap-3 border-white/20 shadow-2xl backdrop-blur-3xl"
            >
              <span className="text-xl">⚡</span>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Speciality</p>
                <p className="text-sm font-black">Scalable .NET Arch</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

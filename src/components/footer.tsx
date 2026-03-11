"use client"

import * as React from "react"
import Link from "next/link"
import { Github, Twitter, Linkedin, Mail } from "lucide-react"
import { personalData } from "@/lib/data"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-16 bg-card/20 border-t border-white/5 relative overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px bg-premium-gradient opacity-50" />

      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="w-11 h-11 rounded-xl bg-premium-gradient flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
                V
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tighter text-gradient">VISHAL.MAURYA</span>
                <span className="text-[9px] font-black tracking-[0.25em] text-muted-foreground uppercase mt-0.5">
                  Portfolio <span className="text-primary">Premium</span>
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-xs text-sm">
              Transforming complex technical requirements into high-performance, scalable digital architectures.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Github, href: personalData.socialLinks.github },
                { icon: Twitter, href: personalData.socialLinks.twitter },
                { icon: Linkedin, href: personalData.socialLinks.linkedin },
                { icon: Mail, href: `mailto:${personalData.email}` },
              ].map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  target="_blank"
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all border border-white/10 group"
                >
                  <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-primary">Quick Links</h4>
            <div className="flex flex-col gap-3 text-sm font-medium text-muted-foreground">
              {["#about", "#projects", "#skills", "#blog", "#contact"].map((href, i) => (
                <Link key={i} href={href} className="hover:text-primary transition-colors capitalize">
                  {href.replace("#", "")}
                </Link>
              ))}
            </div>
          </div>

          {/* Core Skills */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-primary">Core Stack</h4>
            <div className="flex flex-col gap-3 text-sm font-medium text-muted-foreground">
              {["ASP.NET Core / Web API", "React / Angular / Next.js", "SQL Server Optimization", "Clean / N-Tier Architecture"].map((skill, i) => (
                <span key={i} className="cursor-default hover:text-foreground transition-colors">{skill}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground/60">
            © {currentYear} {personalData.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/40 font-medium">
            Built with Next.js · TypeScript · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}

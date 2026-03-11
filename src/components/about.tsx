"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Award, Briefcase, Code2 } from "lucide-react"
import { aboutData, experienceData } from "@/lib/data"

export function About() {
  return (
    <section id="about" className="section-padding bg-muted/20">
      <div className="container-wide">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black tracking-tight"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <div className="w-24 h-1 bg-premium-gradient mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Bio + Stats + Education */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <Code2 className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold">Who am I?</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {aboutData.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6">
              {aboutData.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-4 glass rounded-2xl border-white/20 hover:border-primary/50 transition-colors group"
                >
                  <div className="text-3xl font-black text-gradient mb-1 group-hover:scale-110 transition-transform inline-block">{stat.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Education */}
            <div className="p-8 glass-card rounded-3xl border-white/20">
              <h4 className="text-lg font-bold mb-5 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" /> Education
              </h4>
              {aboutData.education.map((edu, idx) => (
                <div key={idx}>
                  <p className="font-bold text-lg">{edu.degree}</p>
                  <p className="text-primary font-semibold mt-1">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{edu.focus}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Vertical line */}
            <div className="absolute left-[18px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary/50 via-primary/20 to-transparent rounded-full" />

            <div className="space-y-10">
              {experienceData.map((item, index) => (
                <div key={index} className="relative pl-14">
                  {/* Icon */}
                  <div className="absolute left-0 top-1 w-9 h-9 bg-premium-gradient rounded-full flex items-center justify-center z-10 shadow-lg shadow-primary/20">
                    <Briefcase className="w-4 h-4 text-white" />
                  </div>

                  <div>
                    <span className="text-xs font-black text-primary bg-primary/10 px-3 py-1 rounded-full inline-block mb-2 uppercase tracking-wider">
                      {item.period}
                    </span>
                    <h4 className="text-xl font-black mt-1">{item.company}</h4>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">{item.role}</p>

                    <div className="space-y-4">
                      {item.projects.map((proj, pIdx) => (
                        <div key={pIdx} className="space-y-2 p-4 glass rounded-2xl border-white/10">
                          <p className="text-sm font-bold text-primary/80">▸ {proj.name}</p>
                          <ul className="space-y-1.5">
                            {proj.points.map((pt, ptIdx) => (
                              <li key={ptIdx} className="text-xs text-muted-foreground leading-relaxed flex gap-2">
                                <span className="text-primary mt-0.5 flex-shrink-0">•</span>
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

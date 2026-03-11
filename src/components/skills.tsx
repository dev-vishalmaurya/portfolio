"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { skillsData } from "@/lib/data"
import { Badge } from "@/components/ui/badge"

export function Skills() {
  return (
    <section id="skills" className="section-padding bg-background">
      <div className="container-wide">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black tracking-tight"
          >
            My <span className="text-gradient">Skills</span>
          </motion.h2>
          <div className="w-24 h-1 bg-premium-gradient mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="glass-card p-8 rounded-3xl border-white/20 hover:border-primary/40 transition-colors group"
            >
              <div className="mb-6">
                <h3 className="text-xl font-black tracking-tight">
                  <span className="text-gradient">{category.category}</span>
                </h3>
                <div className="w-10 h-0.5 bg-premium-gradient mt-2 rounded-full group-hover:w-full transition-all duration-700" />
              </div>

              <div className="space-y-5">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold">{skill.name}</span>
                      <span className="text-primary font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-primary/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 + sIdx * 0.1 }}
                        className="h-full bg-premium-gradient rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {[".NET Core", "Web API", "Dapper", "React", "Angular", "SQL Server", "N-Tier", "Clean Code", "JWT Auth", "MVC"].map((tag, i) => (
            <Badge
              key={i}
              variant="secondary"
              className="px-5 py-2 rounded-full glass border-white/20 text-sm font-semibold hover:bg-primary/20 hover:border-primary/50 transition-all cursor-default"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  )
}

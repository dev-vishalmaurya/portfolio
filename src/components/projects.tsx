"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, ArrowRight } from "lucide-react"
import { projectsData } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function Projects() {
  const [filter, setFilter] = React.useState("All")
  const categories = ["All", ...Array.from(new Set(projectsData.map(p => p.category)))]

  const filteredProjects = filter === "All"
    ? projectsData
    : projectsData.filter(p => p.category === filter)

  return (
    <section id="projects" className="section-padding bg-muted/20">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black tracking-tight"
            >
              Featured <span className="text-gradient">Projects</span>
            </motion.h2>
            <div className="w-24 h-1 bg-premium-gradient mt-4 rounded-full" />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                  filter === cat
                    ? "bg-premium-gradient text-white shadow-xl shadow-primary/25 scale-105"
                    : "glass border-white/20 hover:border-primary/50 text-muted-foreground hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45 }}
                className="glass-card rounded-[2rem] overflow-hidden group border-white/20 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-5">
                    <Link href={project.live} target="_blank" className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black hover:scale-110 transition-transform hover:bg-primary hover:text-white">
                      <ExternalLink className="w-5 h-5" />
                    </Link>
                    <Link href={project.github} target="_blank" className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:scale-110 transition-transform border border-white/30 hover:bg-primary">
                      <Github className="w-5 h-5" />
                    </Link>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="glass border-white/20 bg-black/40 text-white backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                      {project.category}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <Badge key={i} variant="outline" className="text-[10px] font-bold tracking-widest uppercase border-primary/20 bg-primary/5 text-primary rounded-full px-3">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  <Link href={project.live} target="_blank" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary hover:gap-3 transition-all group/link">
                    View Project <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

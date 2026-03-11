"use client"

import { motion } from "framer-motion"
import { Calendar, ChevronRight } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { blogPosts } from "@/lib/data"

export function BlogList() {
  return (
    <section id="blog" className="section-padding bg-background">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black tracking-tight"
            >
              Latest <span className="text-gradient">Insights</span>
            </motion.h2>
            <div className="w-24 h-1 bg-premium-gradient mt-4 rounded-full" />
          </div>
          <span className="hidden sm:flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-primary/60 cursor-default">
            Articles &amp; Resources
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-3xl overflow-hidden group border-white/20 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="glass border-white/20 bg-primary/80 text-white backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    {post.category}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4 uppercase tracking-widest font-bold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.date}</span>
                </div>

                <h3 className="text-xl font-black mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {post.tags.map((tag, i) => (
                    <Badge key={i} variant="outline" className="text-[10px] font-bold tracking-widest uppercase border-primary/20 bg-primary/5 text-primary rounded-full px-3">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="flex items-center gap-2 text-xs font-black uppercase tracking-widest hover:text-primary transition-colors group/read mt-auto"
                >
                  Read More <ChevronRight className="w-4 h-4 group-hover/read:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

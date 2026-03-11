"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { AnimatePresence } from "framer-motion"
import Link from "next/link"
import { personalData } from "@/lib/data"

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactFormData = z.infer<typeof contactSchema>

export function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        setIsSuccess(true)
        reset()
        setTimeout(() => setIsSuccess(false), 5000)
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-padding bg-muted/20">
      <div className="container-wide">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black tracking-tight"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <div className="w-24 h-1 bg-premium-gradient mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-10 rounded-3xl border-white/20 h-full flex flex-col gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-3">Let&apos;s work together</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I&apos;m currently available for freelance work and full-time opportunities.
                  Have a project in mind or just want to say hi? Feel free to reach out.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  { icon: Mail, label: "Email", value: personalData.email, href: `mailto:${personalData.email}` },
                  { icon: Phone, label: "Phone", value: personalData.phone, href: `tel:${personalData.phone}` },
                  { icon: MapPin, label: "Location", value: personalData.location, href: "#" },
                ].map((item, i) => (
                  <Link key={i} href={item.href} className="flex items-center gap-5 group">
                    <div className="w-12 h-12 bg-premium-gradient rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{item.label}</p>
                      <p className="font-semibold group-hover:text-primary transition-colors">{item.value}</p>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="p-6 glass rounded-2xl border-white/10 mt-auto">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-4">Connect with me</p>
                <div className="flex gap-3">
                  <Link href={personalData.socialLinks.linkedin} target="_blank" className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer group">
                    <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </Link>
                  <Link href={personalData.socialLinks.github} target="_blank" className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer group">
                    <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </Link>
                  <Link href={personalData.socialLinks.twitter} target="_blank" className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer group">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current group-hover:scale-110 transition-transform">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-3xl border-white/20 shadow-2xl relative overflow-hidden"
          >
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 z-20 glass backdrop-blur-3xl flex flex-col items-center justify-center p-12 text-center rounded-3xl"
                >
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 border border-green-500/30">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h4 className="text-2xl font-black mb-3">Message Sent! 🎉</h4>
                  <p className="text-muted-foreground">Thank you for reaching out. I&apos;ll get back to you shortly.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
                  <Input id="name" {...register("name")} placeholder="John Doe"
                    className="h-13 rounded-2xl px-5 glass border-white/20 focus:border-primary/60 transition-all font-medium" />
                  {errors.name && <p className="text-red-500 text-xs font-semibold">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email Address</label>
                  <Input id="email" {...register("email")} placeholder="john@example.com"
                    className="h-13 rounded-2xl px-5 glass border-white/20 focus:border-primary/60 transition-all font-medium" />
                  {errors.email && <p className="text-red-500 text-xs font-semibold">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Subject</label>
                <Input id="subject" {...register("subject")} placeholder="Project Collaboration"
                  className="h-13 rounded-2xl px-5 glass border-white/20 focus:border-primary/60 transition-all font-medium" />
                {errors.subject && <p className="text-red-500 text-xs font-semibold">{errors.subject.message}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Message</label>
                <Textarea id="message" {...register("message")} placeholder="Tell me about your project..." rows={5}
                  className="rounded-2xl px-5 py-4 glass border-white/20 focus:border-primary/60 transition-all font-medium resize-none" />
                {errors.message && <p className="text-red-500 text-xs font-semibold">{errors.message.message}</p>}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 rounded-2xl bg-premium-gradient hover:opacity-90 text-white font-bold shadow-2xl shadow-primary/30 text-sm uppercase tracking-widest border-0 transition-all"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                ) : (
                  <span className="flex items-center justify-center gap-3">
                    Send Message <Send className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

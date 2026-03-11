import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { BlogList } from "@/components/blog-list";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { RevealOnScroll } from "@/components/reveal-on-scroll";

export default function Home() {
  return (
    <main className="relative bg-background">
      <Navbar />
      <Hero />
      <RevealOnScroll animation="slide-up">
        <About />
      </RevealOnScroll>
      <RevealOnScroll animation="zoom-in">
        <Skills />
      </RevealOnScroll>
      <RevealOnScroll animation="slide-up">
        <Projects />
      </RevealOnScroll>
      <RevealOnScroll animation="fade-in">
        <BlogList />
      </RevealOnScroll>
      <RevealOnScroll animation="slide-up">
        <Contact />
      </RevealOnScroll>
      <Footer />
    </main>
  );
}

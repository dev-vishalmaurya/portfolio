"use client"

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Calendar, Tag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// Mock fetching — in real app use getPostBySlug
const mockPosts: any = {
  'modern-web-development-2026': {
    title: "Modern Web Development Trends in 2026",
    date: "March 11, 2026",
    content: `
# Modern Web Development Trends in 2026

Web development is evolving faster than ever. In 2026, we're seeing a massive shift towards **AI-Integrated Development** and **Serverless Edge Computing**.

## 1. AI Integration
AI is no longer just a buzzword. It's becoming an integral part of the development lifecycle. From code generation to automated testing, AI tools are making developers more productive.

\`\`\`javascript
async function generateAIPortfolio(prompt) {
  const response = await fetch('/api/ai/gen', {
    method: 'POST',
    body: JSON.stringify({ prompt })
  });
  return response.json();
}
\`\`\`

## 2. Edge Computing
Running code closer to the user is reducing latency and improving the overall user experience.

## 3. The Return of Clean Design
While animations (GSAP, Framer Motion) are great, performance remains king.
    `,
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    category: "Technology"
  }
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = mockPosts[slug as string];

  if (!post) return <div className="min-h-screen flex items-center justify-center">Post not found</div>;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="container-wide pt-32 pb-20">
         <Link href="/#blog" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary mb-12 hover:-translate-x-1 transition-transform">
           <ArrowLeft className="w-4 h-4" /> Back to Blog
         </Link>

         <div className="max-w-4xl mx-auto">
            <div className="mb-12">
               <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-primary mb-6">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-primary" />
                  <span>{post.category}</span>
               </div>
               <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">{post.title}</h1>
               <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl glass border-white/20">
                  <img src={post.coverImage} className="w-full h-full object-cover" alt={post.title} />
               </div>
            </div>

            <article className="prose prose-neutral dark:prose-invert max-w-none">
               <ReactMarkdown
                 components={{
                   code({node, inline, className, children, ...props}: any) {
                     const match = /language-(\w+)/.exec(className || '')
                     return !inline && match ? (
                       <SyntaxHighlighter
                         style={atomDark as any}
                         language={match[1]}
                         PreTag="div"
                         className="rounded-2xl my-8 overflow-hidden"
                         {...props}
                       >
                         {String(children).replace(/\n$/, '')}
                       </SyntaxHighlighter>
                     ) : (
                       <code className={className} {...props}>
                         {children}
                       </code>
                     )
                   }
                 }}
               >
                 {post.content}
               </ReactMarkdown>
            </article>
         </div>
      </div>
      
      <Footer />
    </main>
  );
}

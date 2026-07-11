import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { blogPosts } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

export default function Blog() {
  return (
    <section id="blog" className="container-px py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Writing"
          title="Notes on Java, React & system design"
          description="Occasional write-ups on things I've learned building with this stack."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <motion.a
              href="#"
              onClick={(e) => e.preventDefault()}
              key={post.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="focus-ring group flex flex-col rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/40"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-accent-400">{post.tag}</span>
              <h3 className="font-display mt-3 font-semibold leading-snug">{post.title}</h3>
              <p className="text-muted mt-2 flex-1 text-sm leading-relaxed">{post.excerpt}</p>
              <div className="text-muted mt-5 flex items-center justify-between text-xs">
                <span>{post.readTime}</span>
                <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-400" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

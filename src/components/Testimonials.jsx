import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { testimonials } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

export default function Testimonials() {
  return (
    <section id="testimonials" className="container-px py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Testimonials" title="Words from people I've worked with" />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass flex h-full flex-col rounded-2xl p-6"
            >
              <Quote className="mb-4 text-accent-400/60" size={26} />
              <blockquote className="text-muted flex-1 text-sm leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <div className="font-display text-sm font-semibold">{t.name}</div>
                <div className="text-muted text-xs">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

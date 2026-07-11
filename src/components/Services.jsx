import { motion } from 'framer-motion'
import { services } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

export default function Services() {
  return (
    <section id="services" className="container-px py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What I can help you build"
          description="Whether it's one layer of the stack or the whole thing, end to end."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/40 hover:bg-white/[0.03]"
            >
              <span className="font-mono text-xs text-accent-400">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display mt-3 font-semibold">{s.title}</h3>
              <p className="text-muted mt-2 text-sm leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

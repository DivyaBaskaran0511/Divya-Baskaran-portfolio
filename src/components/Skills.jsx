import { motion } from 'framer-motion'
import { Code2, Server, Database, Wrench, Layers } from 'lucide-react'
import { skills } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

const icons = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  'Core Concepts': Layers,
  Tools: Wrench
}

export default function Skills() {
  return (
    <section id="skills" className="container-px py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="A full stack toolkit"
          description="From server-side logic to the pixels a user actually touches — here's what I build with."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([category, items], i) => {
            const Icon = icons[category] ?? Code2
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="glass group relative overflow-hidden rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/10 blur-2xl transition-opacity group-hover:opacity-80" />
                <div className="relative mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 text-accent-400">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display font-semibold">{category}</h3>
                </div>
                <div className="relative flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 px-2.5 py-1 text-xs text-muted transition-colors group-hover:border-accent-400/30"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

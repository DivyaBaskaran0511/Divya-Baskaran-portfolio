import { motion } from 'framer-motion'
import { Zap, Code, Building2, Palette, Puzzle, Users } from 'lucide-react'
import { whyHireMe } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

const icons = [Zap, Code, Building2, Palette, Puzzle, Users]

export default function WhyHireMe() {
  return (
    <section id="why-hire-me" className="container-px py-28">
      <div className="mx-auto max-w-6xl">
        <div className="glass shadow-glass rounded-3xl p-8 sm:p-12">
          <SectionHeading eyebrow="Why Hire Me" title="What I bring to a team" align="center" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyHireMe.map((item, i) => {
              const Icon = icons[i % icons.length]
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: (i % 3) * 0.1 }}
                  className="text-center"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 text-accent-400">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display font-semibold">{item.title}</h3>
                  <p className="text-muted mt-2 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

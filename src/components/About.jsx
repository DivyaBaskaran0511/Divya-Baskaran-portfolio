import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { about, education } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="container-px py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="The engineer behind the code" />

        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.9fr]">
          <div>
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-muted mb-5 leading-relaxed"
              >
                {p}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {about.highlights.map((h) => (
                <span
                  key={h}
                  className="glass rounded-full px-3.5 py-1.5 text-xs font-medium text-accent-400"
                >
                  {h}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="glass shadow-glass h-fit rounded-2xl p-7"
          >
            <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-400">
              <GraduationCap size={16} /> Education
            </div>
            <ol className="relative space-y-8 border-l border-white/10 pl-6">
              {education.map((e) => (
                <li key={e.degree} className="relative">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-gradient-to-br from-primary-500 to-accent-500" />
                  <div className="text-muted font-mono text-xs">{e.period}</div>
                  <div className="font-display mt-1 font-semibold">{e.degree}</div>
                  <div className="text-muted text-sm">{e.school}</div>
                  <div className="mt-1 text-sm font-medium text-accent-400">{e.detail}</div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

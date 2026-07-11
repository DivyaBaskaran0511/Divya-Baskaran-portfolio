import { motion } from 'framer-motion'
import { Briefcase, BookOpen, CheckCircle2 } from 'lucide-react'
import { experience, currentLearning } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section id="experience" className="container-px py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Experience" title="Where I've put this to work" />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-8">
            {experience.map((job) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
                className="glass shadow-glass rounded-2xl p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 text-accent-400">
                      <Briefcase size={18} />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold">{job.role}</h3>
                      <div className="text-muted text-sm">
                        {job.company} · {job.location}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-accent-400">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {job.achievements.map((a, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary-400" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="glass shadow-glass h-fit rounded-2xl p-7"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-secondary-500/20 to-accent-500/20 text-accent-400">
                <BookOpen size={18} />
              </span>
              <div>
                <h3 className="font-display font-semibold">Currently Learning</h3>
                <div className="text-muted text-sm">{currentLearning.institute}</div>
              </div>
            </div>
            <p className="text-muted mb-4 text-sm">{currentLearning.program}</p>
            <div className="flex flex-wrap gap-2">
              {currentLearning.topics.map((t) => (
                <span key={t} className="rounded-lg border border-white/10 px-2.5 py-1 text-xs text-muted">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2 } from 'lucide-react'
import { profile } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

const infoCards = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: `+91 ${profile.phone}`, href: `tel:+91${profile.phone}` },
  { icon: MapPin, label: 'Location', value: profile.location, href: null }
]

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sent')
  }

  return (
    <section id="contact" className="container-px py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Open to full stack, Java, or React roles and freelance collaborations."
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            {infoCards.map((c) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45 }}
                className="glass flex items-center gap-4 rounded-2xl p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 text-accent-400">
                  <c.icon size={18} />
                </span>
                <div className="min-w-0">
                  <div className="text-muted text-xs uppercase tracking-wide">{c.label}</div>
                  {c.href ? (
                    <a href={c.href} className="focus-ring truncate font-medium hover:text-accent-400">
                      {c.value}
                    </a>
                  ) : (
                    <div className="truncate font-medium">{c.value}</div>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="flex gap-3"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="focus-ring glass flex h-11 w-11 items-center justify-center rounded-xl hover:text-accent-400"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="focus-ring glass flex h-11 w-11 items-center justify-center rounded-xl hover:text-accent-400"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="glass overflow-hidden rounded-2xl"
            >
              <iframe
                title="Bengaluru location map"
                src="https://www.google.com/maps?q=Bengaluru,Karnataka,India&output=embed"
                className="h-48 w-full grayscale contrast-125 invert-[0.92]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="glass shadow-glass rounded-2xl p-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="text-muted mb-1.5 block text-xs font-medium uppercase tracking-wide">
                  Name
                </label>
                <input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="focus-ring w-full rounded-xl border border-white/10 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted"
                  required
                />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="email" className="text-muted mb-1.5 block text-xs font-medium uppercase tracking-wide">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="focus-ring w-full rounded-xl border border-white/10 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-muted mb-1.5 block text-xs font-medium uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role or project..."
                  rows={5}
                  className="focus-ring w-full resize-none rounded-xl border border-white/10 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === 'sent'}
              className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-primary transition hover:brightness-110 disabled:opacity-70 sm:w-auto"
            >
              {status === 'sent' ? (
                <>
                  <CheckCircle2 size={16} /> Message noted — thank you!
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>
            {status === 'sent' && (
              <p className="text-muted mt-3 text-xs">
                This form is a static demo. Please reach out directly via{' '}
                <a href={`mailto:${profile.email}`} className="text-accent-400 hover:underline">
                  email
                </a>{' '}
                for a real response.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}

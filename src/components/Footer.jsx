import { Github, Linkedin, Mail, ArrowUp, Download } from 'lucide-react'
import { profile, navLinks } from '../data/content.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="container-px border-t border-white/10 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <a href="#home" className="font-display text-lg font-semibold">
              DB<span className="text-gradient">.</span>
            </a>
            <p className="text-muted mt-3 max-w-xs text-sm leading-relaxed">{profile.tagline}</p>
            <div className="mt-5 flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 hover:border-accent-400 hover:text-accent-400"
              >
                <Github size={15} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 hover:border-accent-400 hover:text-accent-400"
              >
                <Linkedin size={15} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 hover:border-accent-400 hover:text-accent-400"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          <div>
            <div className="text-muted mb-4 font-mono text-xs uppercase tracking-widest">Quick Links</div>
            <ul className="space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="focus-ring text-muted hover:text-accent-400">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-muted mb-4 font-mono text-xs uppercase tracking-widest">Get in Touch</div>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="focus-ring text-muted hover:text-accent-400">
                  {profile.email}
                </a>
              </li>
              <li className="text-muted">{profile.location}</li>
              <li>
                <a
                  href="/Divya_Baskaran_Resume.pdf"
                  download
                  className="focus-ring mt-1 inline-flex items-center gap-1.5 text-accent-400 hover:underline"
                >
                  <Download size={14} /> Download Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-muted text-xs">© {year} Divya Baskaran. All rights reserved.</p>
          <a
            href="#home"
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 hover:border-accent-400 hover:text-accent-400"
            aria-label="Back to top"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}

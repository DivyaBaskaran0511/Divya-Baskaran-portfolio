import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react'
import { navLinks, profile } from '../data/content.js'
import { useTheme } from '../hooks/useTheme.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[80] transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="container-px">
        <div
          className={`glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 transition-shadow duration-300 ${
            scrolled ? 'shadow-glass' : ''
          }`}
        >
          <a href="#home" className="font-display text-lg font-semibold tracking-tight">
            DB<span className="text-gradient">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-ring text-muted rounded transition-colors hover:opacity-100 hover:text-accent-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition hover:border-accent-400 hover:text-accent-400"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href="#contact"
              className="focus-ring group inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-glow-primary transition hover:brightness-110"
            >
              Let's Talk
              <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="container-px overflow-hidden md:hidden"
          >
            <div className="glass mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl p-4 font-mono text-sm uppercase tracking-wide">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring rounded px-2 py-2 hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={toggleTheme}
                className="focus-ring mt-1 flex items-center justify-between rounded px-2 py-2 hover:bg-white/5"
              >
                Theme
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

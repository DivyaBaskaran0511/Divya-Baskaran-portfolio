import { useEffect, useState } from 'react'

export default function TypingText({ strings = [], typingSpeed = 55, pause = 1400, className = '' }) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!strings.length) return
    const current = strings[index % strings.length]

    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(t)
    }

    if (deleting && subIndex === 0) {
      setDeleting(false)
      setIndex((i) => (i + 1) % strings.length)
      return
    }

    const t = setTimeout(
      () => setSubIndex((s) => s + (deleting ? -1 : 1)),
      deleting ? typingSpeed / 2 : typingSpeed
    )
    return () => clearTimeout(t)
  }, [subIndex, deleting, index, strings, typingSpeed, pause])

  const current = strings.length ? strings[index % strings.length].slice(0, subIndex) : ''

  return (
    <span className={className}>
      {current}
      <span className="inline-block w-[2px] translate-y-[2px] animate-blink bg-current ml-1 h-[1em]" />
    </span>
  )
}

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { SiLeetcode, SiCodeforces } from 'react-icons/si'

const roles = [
  'Full Stack Developer',
  'MERN Stack',
  'Django Developer',
  'Competitive Programmer',
]

// Floating code snippet lines
const codeLines = [
  'const build = (idea) => ship(idea)',
  'while (alive) { learn(); code(); }',
  'git commit -m "feat: ship it"',
  'npm run make-impact',
  'console.log("Hello, World! 🌍")',
  'SELECT * FROM skills WHERE level > 7',
]

const socialLinks = [
  {
    icon: FiGithub,
    href: 'https://github.com/Kush7415',
    label: 'GitHub',
  },
  {
    icon: FiLinkedin,
    href: 'https://www.linkedin.com/in/kushagra-mandloi/',
    label: 'LinkedIn',
  },
  {
    icon: SiLeetcode,
    href: 'https://leetcode.com/u/kushagra7415/',
    label: 'LeetCode',
  },
  {
    icon: SiCodeforces,
    href: 'https://codeforces.com/profile/Emperor_N',
    label: 'Codeforces',
  },
]

function TypewriterText() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    const delay = isDeleting ? 60 : charIndex === current.length ? 1800 : 90

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === current.length) {
        setIsDeleting(true)
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false)
        setRoleIndex((i) => (i + 1) % roles.length)
      } else {
        setCharIndex((c) => c + (isDeleting ? -1 : 1))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <span className="gradient-text font-semibold">
      {roles[roleIndex].slice(0, charIndex)}
      <span className="animate-pulse text-blue-400">|</span>
    </span>
  )
}

function FloatingCode() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {codeLines.map((line, i) => (
        <motion.div
          key={i}
          className="absolute text-xs font-mono text-blue-500/10 whitespace-nowrap"
          style={{
            top: `${10 + i * 14}%`,
            left: i % 2 === 0 ? '-5%' : '55%',
          }}
          animate={{
            x: i % 2 === 0 ? ['0%', '10%', '0%'] : ['0%', '-8%', '0%'],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8 + i * 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.8,
          }}
        >
          {line}
        </motion.div>
      ))}
    </div>
  )
}

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden"
    >
      {/* Floating background code */}
      <FloatingCode />

      {/* Radial gradient background blob */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1f1f1f] bg-[#111111] text-sm text-gray-400 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight mb-4"
        >
          Hi, I'm Kushagra Mandloi 👋
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-2xl md:text-3xl font-medium text-gray-400 mb-5 h-10"
        >
          <TypewriterText />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-gray-500 max-w-xl mx-auto mb-10"
        >
          Building scalable web apps with clean code & real impact.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <button
            onClick={() => scrollTo('#projects')}
            className="px-7 py-3 rounded-lg font-semibold text-white bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 active:translate-y-0"
          >
            View My Work
          </button>
          <a
            href="/resume.pdf"
            download="Kushagra_Mandloi_Resume.pdf"
            className="px-7 py-3 rounded-lg font-semibold text-gray-300 border border-[#1f1f1f] hover:border-blue-500/50 hover:text-white hover:bg-white/5 transition-all duration-300 hover:-translate-y-0.5"
          >
            Download Resume
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center justify-center gap-5"
        >
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2.5 rounded-lg border border-[#1f1f1f] text-gray-500 hover:text-blue-400 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Icon size={20} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-linear-to-b from-gray-600 to-transparent"
        />
      </motion.div>
    </section>
  )
}

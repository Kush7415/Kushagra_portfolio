import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SiLeetcode, SiCodeforces } from 'react-icons/si'

const EMAIL = 'kushagramandloi93@gmail.com'

const socials = [
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/Kush7415' },
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/kushagra-mandloi/' },
  { icon: SiLeetcode, label: 'LeetCode', href: 'https://leetcode.com/u/kushagra7415/' },
  { icon: SiCodeforces, label: 'Codeforces', href: 'https://codeforces.com/profile/Emperor_N' },
]

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="contact" className="section-padding">
      <div className="container-max" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-blue-400 text-sm font-mono tracking-widest uppercase">07. Get In Touch</span>
          <div className="flex-1 h-px bg-[#1f1f1f]" />
        </motion.div>

        <div className="max-w-2xl mx-auto text-center py-10">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold text-white mb-4"
          >
            Let's Build Something
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-500 text-lg mb-10"
          >
            Open to freelance projects and full-time opportunities. <br />
            Feel free to reach out — I usually respond within 24 hours.
          </motion.p>

          {/* Big email CTA */}
          <motion.a
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-lg transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-1 mb-12"
          >
            <FiMail size={22} />
            Say Hello
          </motion.a>

          {/* Email address text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-gray-600 font-mono text-sm mb-12"
          >
            {EMAIL}
          </motion.p>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="flex-1 h-px bg-[#1f1f1f]" />
            <span className="text-gray-700 text-xs tracking-widest uppercase">Find me on</span>
            <div className="flex-1 h-px bg-[#1f1f1f]" />
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center justify-center flex-wrap gap-3"
          >
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-[#1f1f1f] text-gray-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/5 transition-all duration-200 text-sm font-medium hover:-translate-y-0.5"
              >
                <Icon size={17} />
                {label}
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

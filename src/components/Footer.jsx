import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { SiLeetcode, SiCodeforces } from 'react-icons/si'

const links = [
  { icon: FiGithub, href: 'https://github.com/Kush7415', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/kushagra-mandloi/', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/kushagra7415/', label: 'LeetCode' },
  { icon: SiCodeforces, href: 'https://codeforces.com/profile/Emperor_N', label: 'Codeforces' },
]

export default function Footer() {
  return (
    <footer className="border-t border-[#1f1f1f] py-8">
      <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()}{' '}
          <span className="gradient-text font-medium">Kushagra Mandloi</span>
          . Built with React + Vite + TailwindCSS.
        </p>
        <div className="flex items-center gap-4">
          {links.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-gray-600 hover:text-gray-300 transition-colors duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

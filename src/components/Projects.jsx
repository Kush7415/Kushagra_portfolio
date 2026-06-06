import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'CodeBit — Online Judge',
    description:
      'Full-stack competitive programming platform with live contests, problem submissions, leaderboards, and integration with LeetCode, Codeforces, CodeChef APIs.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: '#', // TODO: Add GitHub repo URL
    live: 'https://codebit-sr.netlify.app/',
    gradient: 'from-blue-600 to-cyan-500',
    glowColor: 'rgba(59,130,246,0.15)',
    tag: 'Full Stack',
  },
  {
    title: 'Sahara Housing',
    description:
      'Smooth, user-friendly real estate portal for browsing and managing property listings with Firebase auth, React-Redux, and optimized APIs with caching.',
    tech: ['React', 'Redux', 'Node.js', 'Firebase', 'Express'],
    github: '#', // TODO: Add GitHub repo URL
    live: 'https://sahara-housing.vercel.app',
    gradient: 'from-purple-600 to-pink-500',
    glowColor: 'rgba(139,92,246,0.15)',
    tag: 'Full Stack',
  },
  {
    title: 'FIX Testing Tool',
    description:
      'A testing tool for FIX protocol messages with message builder UI, ClOrdID mapping, enum value support, import/export, and real-time validation for trading systems.',
    tech: ['Django', 'Python', 'React', 'FIX 4.4', 'WebSocket'],
    github: '#', // TODO: Add GitHub repo URL
    live: null,
    gradient: 'from-green-600 to-emerald-400',
    glowColor: 'rgba(34,197,94,0.15)',
    tag: 'FinTech',
  },
]

function TechBadge({ label }) {
  return (
    <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#1a1a1a] border border-[#2a2a2a] text-gray-400">
      {label}
    </span>
  )
}

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl bg-[#111111] border border-[#1f1f1f] overflow-hidden transition-all duration-300"
      style={{
        boxShadow: `0 0 0 1px rgba(255,255,255,0.03)`,
      }}
      // Apply glow on hover via CSS custom property trick using inline style
    >
      {/* Hover glow overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ boxShadow: `inset 0 0 60px ${project.glowColor}, 0 0 40px ${project.glowColor}` }}
      />

      {/* Gradient header bar */}
      <div className={`h-1.5 w-full bg-linear-to-r ${project.gradient}`} />

      <div className="p-6">
        {/* Tag + title */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className={`text-xs font-semibold bg-linear-to-r ${project.gradient} bg-clip-text text-transparent uppercase tracking-widest`}>
              {project.tag}
            </span>
            <h3 className="text-xl font-bold text-white mt-1 group-hover:text-blue-200 transition-colors">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 pt-4 border-t border-[#1f1f1f]">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white bg-[#1a1a1a] hover:bg-[#222222] border border-[#2a2a2a] hover:border-white/10 transition-all duration-200"
          >
            <FiGithub size={15} />
            GitHub
          </a>
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-linear-to-r ${project.gradient} hover:opacity-90 transition-opacity duration-200`}
            >
              <FiExternalLink size={15} />
              Live Demo
            </a>
          ) : (
            <span className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 bg-[#1a1a1a] border border-[#2a2a2a] cursor-not-allowed">
              <FiExternalLink size={15} />
              Live Demo
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="projects" className="section-padding">
      <div className="container-max" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-blue-400 text-sm font-mono tracking-widest uppercase">05. What I've Built</span>
          <div className="flex-1 h-px bg-[#1f1f1f]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-bold text-white mb-12"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

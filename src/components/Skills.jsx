import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import {
  SiC, SiCplusplus, SiJavascript, SiPython,
  SiReact, SiTailwindcss, SiHtml5, SiCss,
  SiNodedotjs, SiExpress, SiDjango,
  SiMongodb, SiPostgresql, SiGit, SiGithub, SiPostman, SiLinux, SiDocker,
} from 'react-icons/si'
import { FiCode } from 'react-icons/fi'
import { FaJava } from 'react-icons/fa6'

const categories = [
  {
    title: 'Languages',
    color: 'from-blue-600/20 to-blue-600/5',
    borderColor: 'border-blue-500/20',
    iconColor: 'text-blue-400',
    skills: [
      { name: 'C', icon: SiC, color: '#A8B9CC' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Java', icon: FaJava, color: '#ED8B00' },
    ],
  },
  {
    title: 'Frontend',
    color: 'from-purple-600/20 to-purple-600/5',
    borderColor: 'border-purple-500/20',
    iconColor: 'text-purple-400',
    skills: [
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'TailwindCSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
    ],
  },
  {
    title: 'Backend',
    color: 'from-green-600/20 to-green-600/5',
    borderColor: 'border-green-500/20',
    iconColor: 'text-green-400',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#ffffff' },
      { name: 'Django', icon: SiDjango, color: '#092E20' },
      { name: 'REST APIs', icon: FiCode, color: '#6366F1' },
    ],
  },
  {
    title: 'Database & Tools',
    color: 'from-orange-600/20 to-orange-600/5',
    borderColor: 'border-orange-500/20',
    iconColor: 'text-orange-400',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    ],
  },
]

function SkillCard({ name, icon: Icon, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -4, scale: 1.05 }}
      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#111111] border border-[#1f1f1f] hover:border-white/10 cursor-default group transition-all duration-200 hover:shadow-lg hover:shadow-black/30"
    >
      <Icon size={28} style={{ color }} className="transition-transform duration-200 group-hover:scale-110" />
      <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors text-center leading-tight">
        {name}
      </span>
    </motion.div>
  )
}

function CategoryCard({ title, color, borderColor, iconColor, skills, catIndex }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: catIndex * 0.1 }}
      className={`p-6 rounded-2xl bg-linear-to-br ${color} border ${borderColor} relative overflow-hidden`}
    >
      {/* Grid bg pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <h3 className={`relative text-sm font-semibold uppercase tracking-widest ${iconColor} mb-5`}>
        {title}
      </h3>
      <div className="relative grid grid-cols-3 sm:grid-cols-4 gap-3">
        {skills.map((skill, i) => (
          <SkillCard key={skill.name} {...skill} delay={catIndex * 0.05 + i * 0.04} />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="skills" className="section-padding">
      <div className="container-max" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-blue-400 text-sm font-mono tracking-widest uppercase">03. What I Use</span>
          <div className="flex-1 h-px bg-[#1f1f1f]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-bold text-white mb-12"
        >
          Tech Stack
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.title} {...cat} catIndex={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const achievements = [
  {
    emoji: '🏆',
    title: 'Codeforces Specialist',
    subtitle: 'Max Rating 1400',
    description:
      'Achieved Specialist rank on Codeforces through consistent participation in competitive programming contests and problem solving.',
    color: 'from-yellow-600/20 to-yellow-600/5',
    borderColor: 'border-yellow-500/20',
    glowColor: 'rgba(234,179,8,0.08)',
    badgeColor: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  },
  {
    emoji: '💻',
    title: '800+ Problems',
    subtitle: 'LeetCode · Codeforces · CodeChef',
    description:
      'Solved 800+ algorithmic problems across multiple platforms, covering data structures, dynamic programming, graphs, and competitive math.',
    color: 'from-blue-600/20 to-blue-600/5',
    borderColor: 'border-blue-500/20',
    glowColor: 'rgba(59,130,246,0.08)',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  },
  {
    emoji: '🎯',
    title: 'Graph Camp Mentee',
    subtitle: 'Selected from 80,000 Students',
    description:
      'Selected as a mentee for the exclusive Graph Camp by a Codeforces Master, chosen from 80,000+ students across India.',
    color: 'from-purple-600/20 to-purple-600/5',
    borderColor: 'border-purple-500/20',
    glowColor: 'rgba(139,92,246,0.08)',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
]

export default function Achievements() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="achievements" className="section-padding">
      <div className="container-max" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-blue-400 text-sm font-mono tracking-widest uppercase">06. Milestones</span>
          <div className="flex-1 h-px bg-[#1f1f1f]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-bold text-white mb-12"
        >
          Achievements
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -5, scale: 1.01 }}
              className={`relative p-6 rounded-2xl bg-linear-to-br ${item.color} border ${item.borderColor} overflow-hidden group transition-all duration-300`}
              style={{ boxShadow: `0 0 0 1px rgba(255,255,255,0.02)` }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ boxShadow: `inset 0 0 40px ${item.glowColor}` }}
              />

              {/* Emoji */}
              <div className="text-5xl mb-4">{item.emoji}</div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>

              {/* Subtitle badge */}
              <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium border mb-3 ${item.badgeColor}`}>
                {item.subtitle}
              </span>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

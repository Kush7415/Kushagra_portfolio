import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { RiMapPin2Line, RiCalendarLine, RiBriefcaseLine } from 'react-icons/ri'

const experiences = [
  {
    company: 'Integral Development Corporation',
    role: 'SDE Intern',
    duration: 'Feb 2026 – Present',
    location: 'Remote',
    current: true,
    color: 'from-blue-600 to-cyan-500',
    points: [
      'Building real-time trading dashboard in Django for live FIX protocol message tracking',
      'Implementing FIX 4.4 protocol for financial system communication',
      'Developing mock exchange in Python for order execution simulation',
      'Automated FIX data parsing for improved debugging speed',
    ],
    tech: ['Django', 'Python', 'React', 'FIX Protocol', 'TCP/IP'],
  },
  {
    company: 'WhatBytes',
    role: 'Backend Developer Intern',
    duration: 'Oct 2025 – Dec 2025',
    location: 'Remote',
    current: false,
    color: 'from-purple-600 to-pink-500',
    points: [
      'Built B2B career platform with AI-powered resume parsing',
      'Integrated Claude AI for resume intelligence, skill mapping, and job suggestions',
      'Designed scalable 4-level skill structure with step-by-step onboarding system',
    ],
    tech: ['Django', 'Python', 'Claude API', 'PostgreSQL', 'REST APIs'],
  },
  {
    company: 'AlgoUniversity',
    role: 'SWE Co-Op Intern',
    duration: 'Jun 2025 – Oct 2025',
    location: 'Remote',
    current: false,
    color: 'from-green-600 to-emerald-400',
    points: [
      'Built full-stack competitive programming platform from scratch',
      'Integrated LeetCode, Codeforces, CodeChef APIs for live stats',
      'RESTful APIs for auth, contests, code submissions (Express + MongoDB)',
      'React frontend with JWT auth, filtering, and discussion system',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'MERN'],
  },
]

function TechChip({ label }) {
  return (
    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#1a1a1a] border border-[#2a2a2a] text-gray-400">
      {label}
    </span>
  )
}

function TimelineEntry({ exp, index }) {
  const isLeft = index % 2 === 0

  return (
    <div className={`relative flex md:items-start gap-0 md:gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="flex-1 ml-8 md:ml-0"
      >
        <div className="p-6 rounded-2xl bg-[#111111] border border-[#1f1f1f] hover:border-white/10 transition-all duration-300 hover:shadow-xl hover:shadow-black/30 group">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
            <div>
              {/* Company logo placeholder + name */}
              <div className="flex items-center gap-3 mb-1">
                <div className={`w-9 h-9 rounded-lg bg-linear-to-br ${exp.color} flex items-center justify-center flex-shrink-0`}>
                  <RiBriefcaseLine className="text-white" size={18} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg leading-tight">{exp.role}</h3>
                  <p className={`text-sm font-semibold bg-linear-to-r ${exp.color} bg-clip-text text-transparent`}>
                    {exp.company}
                  </p>
                </div>
              </div>
            </div>
            {/* Badges */}
            <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-3 py-1">
                <RiCalendarLine size={11} />
                {exp.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-3 py-1">
                <RiMapPin2Line size={11} />
                {exp.location}
              </span>
              {exp.current && (
                <span className="inline-flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 border border-green-400/20 rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Current
                </span>
              )}
            </div>
          </div>

          {/* Bullet points */}
          <ul className="space-y-2 mb-4">
            {exp.points.map((pt, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-gray-400 leading-relaxed">
                <span className={`w-1.5 h-1.5 rounded-full bg-linear-to-br ${exp.color} flex-shrink-0 mt-1.5`} />
                {pt}
              </li>
            ))}
          </ul>

          {/* Tech chips */}
          <div className="flex flex-wrap gap-2">
            {exp.tech.map((t) => (
              <TechChip key={t} label={t} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Center dot on timeline */}
      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-7 flex flex-col items-center z-10">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className={`w-4 h-4 rounded-full bg-linear-to-br ${exp.color} ring-4 ring-[#0a0a0a]`}
        />
      </div>

      {/* Empty spacer on alternating side (desktop only) */}
      <div className="hidden md:block flex-1" />
    </div>
  )
}

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="experience" className="section-padding">
      <div className="container-max" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-blue-400 text-sm font-mono tracking-widest uppercase">04. Where I've Worked</span>
          <div className="flex-1 h-px bg-[#1f1f1f]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-bold text-white mb-16"
        >
          Work Experience
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-blue-600/50 via-purple-600/30 to-transparent md:-translate-x-px" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => (
              <TimelineEntry key={exp.company} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

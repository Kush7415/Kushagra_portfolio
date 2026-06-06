import { motion } from 'framer-motion'
import { useScrollAnimation, useCounter } from '../hooks/useScrollAnimation'

const stats = [
  { value: 800, suffix: '+', label: 'Problems Solved' },
  { value: 3, suffix: '', label: 'Internships' },
  { value: 1400, suffix: '', label: 'CF Rating' },
  { value: 21, suffix: '+', label: 'Events Led' },
]

function StatCounter({ value, suffix, label, isVisible }) {
  const count = useCounter(value, 1800, isVisible)
  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-3xl font-bold gradient-text">
        {count}{suffix}
      </span>
      <span className="text-sm text-gray-500 mt-1">{label}</span>
    </div>
  )
}

export default function About() {
  const { ref, isVisible } = useScrollAnimation(0.15)

  return (
    <section id="about" className="section-padding">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section label */}
          <div className="flex items-center gap-3 mb-12">
            <span className="text-blue-400 text-sm font-mono tracking-widest uppercase">02. Who I Am</span>
            <div className="flex-1 h-px bg-[#1f1f1f]" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: photo placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex justify-center"
            >
              <div className="relative">
                {/* Outer glow ring */}
                <div className="absolute -inset-1 rounded-2xl bg-linear-to-br from-blue-600 to-purple-600 opacity-50 blur-sm" />
                {/* Profile photo */}
                <img
                  src="/profile.jpg"
                  alt="Kushagra Mandloi"
                  loading="lazy"
                  className="relative w-72 h-80 object-cover object-top rounded-2xl border border-[#1f1f1f]"
                />
              </div>
            </motion.div>

            {/* Right: text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-5"
            >
              <h2 className="text-4xl font-bold text-white">About Me</h2>

              <p className="text-gray-400 leading-relaxed">
                Final year B.Tech Computer Science student at{' '}
                <span className="text-blue-400 font-medium">IIIT Nagpur</span>{' '}
                (2022–2026), CGPA 7.90, specializing in HCI & Game Technology.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Passionate full stack developer with hands-on experience at{' '}
                <span className="text-purple-400 font-medium">3 startups</span>. I love building
                products that solve real problems — from trading platforms to competitive
                programming judges.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Outside of code, I led{' '}
                <span className="text-blue-400 font-medium">Kshitij</span> (IIIT Nagpur sports
                fest) as Sports Secretary, managing a ₹7L+ budget and 21+ events.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#1f1f1f]">
                {stats.map((stat) => (
                  <StatCounter key={stat.label} {...stat} isVisible={isVisible} />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

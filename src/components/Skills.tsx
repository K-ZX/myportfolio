import React from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const categories = [
  {
    name: 'Frontend',
    items: ['TypeScript', 'React 18', 'Framer Motion', 'Tailwind CSS', 'Canvas API', 'Vite'],
    color: '#61dafb',
  },
  {
    name: 'Backend',
    items: ['Node.js', 'Express', 'Socket.io', 'REST APIs', 'JWT Auth', 'Sharp'],
    color: '#3c873a',
  },
  {
    name: 'Database',
    items: ['MongoDB', 'Mongoose', 'GridFS', 'Aggregation Pipeline', 'Indexing'],
    color: '#47a248',
  },
  {
    name: 'DevOps & Tools',
    items: ['Docker', 'Git', 'GitHub', 'Vercel', 'Netlify', 'Postman'],
    color: '#2496ed',
  },
]

export default function Skills() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      id="skills"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16"
      >
        <p
          className="text-xs font-medium text-amber-400 tracking-widest uppercase mb-4"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          03 / Skills
        </p>
        <h2
          className="font-black text-5xl md:text-6xl leading-tight"
          style={{ fontFamily: "'Cabinet Grotesk', system-ui, sans-serif" }}
        >
          The full
          <br />
          <span className="text-gradient">stack.</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: ci * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/5 bg-[#111111] p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: cat.color }}
              />
              <h3
                className="font-semibold text-sm text-white"
                style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
              >
                {cat.name}
              </h3>
            </div>
            <div className="flex flex-col gap-2">
              {cat.items.map((item, ii) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: ci * 0.1 + ii * 0.06, duration: 0.3 }}
                  className="flex items-center gap-2.5 group cursor-default"
                >
                  <span
                    className="w-1 h-1 rounded-full flex-shrink-0 opacity-40 group-hover:opacity-100 transition-opacity"
                    style={{ background: cat.color }}
                  />
                  <span
                    className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors duration-150"
                    style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

import React from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Code2, Server, Database, Layers } from 'lucide-react'

const techStack = [
  { name: 'TypeScript', color: '#3178c6' },
  { name: 'React', color: '#61dafb' },
  { name: 'Node.js', color: '#3c873a' },
  { name: 'Express', color: '#ffffff' },
  { name: 'MongoDB', color: '#47a248' },
  { name: 'Socket.io', color: '#010101' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'Git', color: '#f05032' },
  { name: 'REST APIs', color: '#f59e0b' },
  { name: 'JWT', color: '#d97706' },
  { name: 'Tailwind', color: '#06b6d4' },
  { name: 'Vite', color: '#646cff' },
]

const facts = [
  { icon: Code2, label: '6 full-stack projects shipped' },
  { icon: Server, label: 'REST & real-time WebSocket APIs' },
  { icon: Database, label: 'MongoDB + GridFS experience' },
  { icon: Layers, label: 'Docker containerised deployments' },
]

export default function About() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Section header */}
        <div className="mb-16">
          <p
            className="text-xs font-medium text-amber-400 tracking-widest uppercase mb-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            01 / About
          </p>
          <h2
            className="font-black text-5xl md:text-6xl leading-tight"
            style={{ fontFamily: "'Cabinet Grotesk', system-ui, sans-serif" }}
          >
            Code that
            <br />
            <span className="text-gradient">actually ships.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <div>
            <div
              className="space-y-5 text-gray-400 leading-relaxed text-lg"
              style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
            >
              <p>
                I'm a full-stack developer who cares about the details — clean architecture,
                performant APIs, and UIs that feel right. I've built six end-to-end projects
                spanning real-time collaboration, media processing, analytics, and task management.
              </p>
              <p>
                My stack is TypeScript-first across the board. I'm comfortable owning the full
                vertical: designing the data model, wiring up the API, and building the interface
                that users actually interact with.
              </p>
              <p>
                Currently looking for opportunities where I can ship meaningful product and
                grow alongside a strong engineering team.
              </p>
            </div>

            {/* Facts */}
            <div className="grid grid-cols-2 gap-3 mt-10">
              {facts.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 p-3 rounded-lg border border-white/5 bg-white/[0.02]"
                >
                  <Icon size={16} className="text-amber-400 flex-shrink-0" />
                  <span
                    className="text-xs text-gray-400"
                    style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <p
              className="text-xs font-medium text-gray-500 tracking-widest uppercase mb-6"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium border border-white/5 bg-white/[0.02] text-gray-300 hover:border-amber-500/30 hover:text-amber-400 transition-all duration-200 cursor-default"
                  style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
                >
                  {tech.name}
                </motion.span>
              ))}
            </div>

            {/* Avatar placeholder */}
            <div className="mt-10 w-full aspect-video rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center overflow-hidden relative">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: 'radial-gradient(circle at 50% 50%, #f59e0b 0%, transparent 60%)',
                }}
              />
              <div className="relative z-10 text-center">
                <div
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 mx-auto mb-4 flex items-center justify-center text-3xl font-black text-black"
                  style={{ fontFamily: "'Cabinet Grotesk', system-ui, sans-serif" }}
                >
                  AL
                </div>
                <p
                  className="text-gray-500 text-sm"
                  style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
                >
                  Photo coming soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

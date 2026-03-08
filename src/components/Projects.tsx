import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      id="projects"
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
          02 / Projects
        </p>
        <h2
          className="font-black text-5xl md:text-6xl leading-tight"
          style={{ fontFamily: "'Cabinet Grotesk', system-ui, sans-serif" }}
        >
          Things I've
          <br />
          <span className="text-gradient">built.</span>
        </h2>
        <p
          className="mt-6 text-gray-500 max-w-xl text-lg"
          style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
        >
          Six full-stack projects covering real-time systems, media processing, analytics, and collaboration tools.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} isVisible={isVisible} />
        ))}
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'

interface Props {
  project: Project
  index: number
  isVisible: boolean
}

export default function ProjectCard({ project, index, isVisible }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative rounded-2xl border border-white/5 bg-[#111111] overflow-hidden hover:border-white/10 transition-all duration-300 hover:scale-[1.02]"
      whileHover={{ boxShadow: `0 20px 60px ${project.color}15` }}
    >
      {/* Color accent top bar */}
      <div
        className="h-0.5 w-full"
        style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
      />

      {/* Screenshot placeholder */}
      <div
        className="relative h-44 flex items-center justify-center overflow-hidden"
        style={{ background: `${project.color}08` }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 30% 50%, ${project.color}40 0%, transparent 70%)`,
          }}
        />
        <div className="relative z-10 text-center">
          <div
            className="text-4xl font-black mb-1 opacity-20"
            style={{
              fontFamily: "'Cabinet Grotesk', system-ui, sans-serif",
              color: project.color,
            }}
          >
            {project.name[0]}
          </div>
          <span
            className="text-xs text-gray-600"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {project.category}
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <a
            href={project.liveUrl}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 backdrop-blur text-white text-sm font-medium hover:bg-white/20 transition-colors"
            style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
          >
            <ExternalLink size={14} />
            Demo
          </a>
          <a
            href={project.githubUrl}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 backdrop-blur text-white text-sm font-medium hover:bg-white/20 transition-colors"
            style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
          >
            <Github size={14} />
            Code
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3
            className="font-bold text-xl text-white"
            style={{ fontFamily: "'Cabinet Grotesk', system-ui, sans-serif" }}
          >
            {project.name}
          </h3>
          <ArrowUpRight
            size={18}
            className="text-gray-600 group-hover:text-amber-400 transition-colors duration-200 flex-shrink-0 mt-0.5"
          />
        </div>

        <p
          className="text-sm text-gray-400 mb-4 leading-relaxed"
          style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
        >
          {project.tagline}
        </p>

        {/* Features */}
        <ul className="space-y-1.5 mb-5">
          {project.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2 text-sm text-gray-500"
              style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
            >
              <span
                className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                style={{ background: project.color }}
              />
              {feat}
            </li>
          ))}
        </ul>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-xs font-medium border border-white/5 text-gray-500"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

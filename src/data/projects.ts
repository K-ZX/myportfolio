export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  tech: string[]
  features: string[]
  liveUrl: string
  githubUrl: string
  color: string
  category: string
}

export const projects: Project[] = [
  {
    id: 'roomwatt',
    name: 'RoomWatt',
    tagline: 'Smart energy monitoring for student accommodation',
    description: 'A full-stack web application that helps students and landlords monitor, track, and optimise energy consumption across shared accommodation. Features real-time dashboards and actionable insights.',
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Chart.js'],
    features: [
      'Real-time energy consumption dashboard',
      'Room-by-room usage tracking & comparison',
      'Cost estimation and billing insights',
      'Historical trends with interactive charts',
    ],
    liveUrl: '#',
    githubUrl: '#',
    color: '#10b981',
    category: 'Full-Stack',
  },
  {
    id: 'taskflow',
    name: 'TaskFlow',
    tagline: 'Full-stack task manager with JWT auth',
    description: 'A feature-rich task management application with secure JWT authentication, real-time updates, and advanced filtering. Built for teams that need structure without the bloat.',
    tech: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'JWT authentication with refresh tokens',
      'CRUD operations with optimistic updates',
      'Advanced filtering, sorting & search',
      'Kanban-style status management',
    ],
    liveUrl: '#',
    githubUrl: '#',
    color: '#3b82f6',
    category: 'Full-Stack',
  },
  {
    id: 'devpulse',
    name: 'DevPulse',
    tagline: 'Real-time developer activity feed',
    description: 'A live activity aggregator that streams developer events via WebSockets. Integrates with GitHub webhooks to surface commits, PRs, and deployments in a unified feed with live analytics.',
    tech: ['TypeScript', 'React', 'Socket.io', 'Node.js', 'MongoDB'],
    features: [
      'Real-time WebSocket event streaming',
      'GitHub webhook integration',
      'Live analytics and activity graphs',
      'Multi-repo event aggregation',
    ],
    liveUrl: '#',
    githubUrl: '#',
    color: '#8b5cf6',
    category: 'Real-Time',
  },
  {
    id: 'snapvault',
    name: 'SnapVault',
    tagline: 'Media upload & gallery platform',
    description: 'A high-performance media platform with drag-and-drop uploads, server-side image processing, and a dynamic masonry gallery. Built on MongoDB GridFS for scalable binary storage.',
    tech: ['TypeScript', 'React', 'Node.js', 'MongoDB GridFS', 'Sharp'],
    features: [
      'Drag-and-drop multi-file uploads',
      'Server-side image processing & WebP conversion',
      'Dynamic masonry gallery layout',
      'Secure presigned URL delivery',
    ],
    liveUrl: '#',
    githubUrl: '#',
    color: '#ec4899',
    category: 'Full-Stack',
  },
  {
    id: 'collabboard',
    name: 'CollabBoard',
    tagline: 'Real-time collaborative whiteboard',
    description: 'A multiplayer drawing canvas where teams can sketch, annotate, and ideate together in real time. Supports full undo/redo history, multiple shape tools, and cursor presence.',
    tech: ['TypeScript', 'React', 'Canvas API', 'Socket.io', 'MongoDB'],
    features: [
      'Multi-user real-time drawing with cursor presence',
      'Shape tools: pen, rect, circle, arrow, text',
      'Full undo/redo history stack',
      'Session persistence and board export',
    ],
    liveUrl: '#',
    githubUrl: '#',
    color: '#f59e0b',
    category: 'Real-Time',
  },
  {
    id: 'metricsmesh',
    name: 'MetricsMesh',
    tagline: 'Production analytics dashboard',
    description: 'An enterprise-grade analytics platform for monitoring production systems. Features role-based access control, time-series visualisations, and Docker-based deployment.',
    tech: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Docker'],
    features: [
      'Time-series metrics with configurable windows',
      'Role-based access control (RBAC)',
      'Interactive charts with drill-down capability',
      'Docker Compose deployment setup',
    ],
    liveUrl: '#',
    githubUrl: '#',
    color: '#06b6d4',
    category: 'Full-Stack',
  },
]

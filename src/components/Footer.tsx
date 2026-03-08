export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p
          className="text-sm text-gray-600"
          style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
        >
          © {new Date().getFullYear()} — Built with React, TypeScript & Tailwind
        </p>
        <p
          className="text-xs text-gray-700"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Designed & developed from scratch
        </p>
      </div>
    </footer>
  )
}

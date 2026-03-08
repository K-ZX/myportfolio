import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Github, Linkedin, Mail, Send } from 'lucide-react'

export default function Contact() {
  const { ref, isVisible } = useScrollReveal()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Replace YOUR_FORM_ID with your Formspree form ID
    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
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
          04 / Contact
        </p>
        <h2
          className="font-black text-5xl md:text-6xl leading-tight"
          style={{ fontFamily: "'Cabinet Grotesk', system-ui, sans-serif" }}
        >
          Let's work
          <br />
          <span className="text-gradient">together.</span>
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Left */}
        <div>
          <p
            className="text-gray-400 text-lg leading-relaxed mb-10"
            style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
          >
            I'm currently open to full-time roles and freelance projects. If you've got something
            interesting, drop me a message — I typically respond within 24 hours.
          </p>
          <div className="flex flex-col gap-4">
            {[
              { icon: Github, label: 'GitHub', href: '#', value: 'github.com/yourusername' },
              { icon: Linkedin, label: 'LinkedIn', href: '#', value: 'linkedin.com/in/yourprofile' },
              { icon: Mail, label: 'Email', href: 'mailto:hello@example.com', value: 'hello@example.com' },
            ].map(({ icon: Icon, label, href, value }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-amber-500/20 hover:bg-amber-500/5 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center group-hover:border-amber-500/30 transition-colors">
                  <Icon size={18} className="text-gray-400 group-hover:text-amber-400 transition-colors" />
                </div>
                <div>
                  <p
                    className="text-xs text-gray-600 mb-0.5"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {label}
                  </p>
                  <p
                    className="text-sm text-gray-300"
                    style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
                  >
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                className="block text-xs text-gray-500 mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Smith"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-amber-500/40 transition-colors"
                style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
              />
            </div>
            <div>
              <label
                className="block text-xs text-gray-500 mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="john@company.com"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-amber-500/40 transition-colors"
                style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
              />
            </div>
          </div>
          <div>
            <label
              className="block text-xs text-gray-500 mb-2"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Message
            </label>
            <textarea
              required
              rows={6}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-amber-500/40 transition-colors resize-none"
              style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending' || status === 'sent'}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-amber-500 text-black font-semibold text-sm hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
            style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
          >
            <Send size={16} />
            {status === 'idle' && 'Send Message'}
            {status === 'sending' && 'Sending...'}
            {status === 'sent' && 'Message Sent!'}
            {status === 'error' && 'Try Again'}
          </button>
          {status === 'sent' && (
            <p
              className="text-center text-sm text-green-400"
              style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}
            >
              Thanks! I'll get back to you soon.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

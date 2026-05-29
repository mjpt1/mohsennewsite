'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const CONTACT_ITEMS = [
  { icon: '✉', label: 'Email', value: 'hello@mahsen81.ir', href: 'mailto:hello@mahsen81.ir' },
  { icon: '⌘', label: 'GitHub', value: 'github.com/mahsen81', href: 'https://github.com/mahsen81' },
  { icon: '◈', label: 'LinkedIn', value: 'linkedin.com/in/mahsen81', href: '#' },
];

export default function ContactSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, wire to an API route or form service
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-28 px-6 lg:px-12 bg-[#161c27]">
      {/* Top clip */}
      <div
        className="absolute top-0 left-0 right-0 h-16 bg-bg"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 100%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-highlight" />
            <span className="font-fira text-highlight text-xs tracking-[0.3em] uppercase">
              Let's Build
            </span>
            <div className="w-8 h-px bg-highlight" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-poppins font-black text-4xl md:text-5xl lg:text-6xl text-text-primary"
          >
            Get in <span className="text-highlight text-glow-green">Touch</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 font-inter text-text-muted text-lg max-w-xl mx-auto"
          >
            Have a project in mind? Let's talk about how we can build it together.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 flex flex-col justify-center gap-8"
          >
            <div>
              <h3 className="font-poppins font-bold text-xl text-text-primary mb-2">
                Direct Channels
              </h3>
              <p className="font-inter text-sm text-text-muted leading-relaxed">
                We respond within 24 hours. For urgent matters, email directly.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              {CONTACT_ITEMS.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors duration-200">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-inter text-xs text-text-muted">{item.label}</div>
                    <div className="font-fira text-sm text-text-primary group-hover:text-accent transition-colors duration-200">
                      {item.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="font-fira text-xs text-text-muted tracking-wider">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-inter text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-accent/50 focus:bg-accent/5 transition-all duration-200"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-fira text-xs text-text-muted tracking-wider">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@company.com"
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-inter text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-accent/50 focus:bg-accent/5 transition-all duration-200"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-fira text-xs text-text-muted tracking-wider">YOUR MESSAGE</label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  rows={5}
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-inter text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-accent/50 focus:bg-accent/5 transition-all duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className={`
                  w-full py-4 rounded-lg font-poppins font-bold text-sm tracking-wide
                  transition-all duration-300
                  ${submitted
                    ? 'bg-highlight text-bg shadow-[0_0_20px_rgba(0,255,127,0.4)]'
                    : 'bg-accent text-bg hover:bg-accent/90 shadow-[0_0_20px_rgba(0,191,255,0.3)] hover:shadow-[0_0_40px_rgba(0,191,255,0.5)]'
                  }
                `}
              >
                {submitted ? '✓ Message Sent!' : 'Send Message →'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

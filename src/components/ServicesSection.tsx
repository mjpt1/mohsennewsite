'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const SERVICES = [
  {
    icon: '◈',
    title: 'Full-Stack Development',
    description:
      'End-to-end web applications built with Next.js, React, and Node.js. From pixel-perfect UIs to high-throughput APIs.',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    accent: '#00BFFF',
  },
  {
    icon: '⬡',
    title: 'Cloud Architecture',
    description:
      'Scalable, fault-tolerant infrastructure on AWS & GCP. Container orchestration, CI/CD pipelines, and IaC with Terraform.',
    tags: ['Docker', 'Kubernetes', 'AWS', 'Terraform'],
    accent: '#00FF7F',
  },
  {
    icon: '◎',
    title: 'AI Integration',
    description:
      'Embed intelligence into your product with LLM APIs, RAG systems, vector databases, and fine-tuned models.',
    tags: ['OpenAI', 'LangChain', 'Pinecone', 'Python'],
    accent: '#00BFFF',
  },
  {
    icon: '⬢',
    title: 'Performance Engineering',
    description:
      'Deep audits, Core Web Vitals optimisation, caching strategies, and database query profiling for sub-100ms responses.',
    tags: ['Redis', 'CDN', 'Profiling', 'WebSockets'],
    accent: '#00FF7F',
  },
  {
    icon: '◉',
    title: 'API Design',
    description:
      'RESTful and GraphQL API design with OpenAPI specs, authentication flows, rate limiting, and developer SDKs.',
    tags: ['GraphQL', 'REST', 'OAuth2', 'Swagger'],
    accent: '#00BFFF',
  },
  {
    icon: '⬟',
    title: 'Security & DevSecOps',
    description:
      'Security-first development: penetration testing, OWASP compliance, secrets management, and zero-trust architecture.',
    tags: ['OWASP', 'Vault', 'Zero-Trust', 'SAST'],
    accent: '#00FF7F',
  },
];

function ServiceCard({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: 'easeOut' }}
      className="glass card-glow rounded-xl p-6 flex flex-col gap-4 relative overflow-hidden group"
      style={{ borderColor: 'rgba(0,191,255,0.15)' }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)` }}
      />

      {/* Icon */}
      <div
        className="text-3xl w-12 h-12 rounded-lg flex items-center justify-center"
        style={{
          color: service.accent,
          background: `${service.accent}15`,
          border: `1px solid ${service.accent}30`,
        }}
      >
        {service.icon}
      </div>

      {/* Title */}
      <h3 className="font-poppins font-bold text-lg text-text-primary group-hover:text-accent transition-colors duration-300">
        {service.title}
      </h3>

      {/* Description */}
      <p className="font-inter text-sm text-text-muted leading-relaxed flex-1">
        {service.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span key={tag} className="tech-tag">{tag}</span>
        ))}
      </div>

      {/* Bottom right decoration */}
      <div
        className="absolute bottom-4 right-4 font-fira text-[10px] opacity-20 group-hover:opacity-60 transition-opacity duration-300"
        style={{ color: service.accent }}
      >
        {'// ' + String(index + 1).padStart(2, '0')}
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="services" className="relative py-28 px-6 lg:px-12">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div ref={titleRef} className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-accent" />
            <span className="font-fira text-accent text-xs tracking-[0.3em] uppercase">
              What We Build
            </span>
            <div className="w-8 h-px bg-accent" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-poppins font-black text-4xl md:text-5xl lg:text-6xl text-text-primary"
          >
            Our <span className="text-accent text-glow">Services</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 font-inter text-text-muted text-lg max-w-2xl mx-auto"
          >
            Full-spectrum software engineering — from concept to production, at scale.
          </motion.p>
        </div>

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

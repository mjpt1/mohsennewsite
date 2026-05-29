'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const PROJECTS = [
  {
    id: '01',
    title: 'NexusCMS',
    type: 'SaaS Platform',
    description:
      'A headless CMS powering 50+ publications. Custom plugin architecture, real-time collaboration, and multi-tenant data isolation.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    stat1: { label: 'Uptime', value: '99.98%' },
    stat2: { label: 'Req/sec', value: '12k' },
    color: '#00BFFF',
  },
  {
    id: '02',
    title: 'TradeFlow AI',
    type: 'FinTech · AI',
    description:
      'Real-time market data pipeline with ML-powered anomaly detection. Sub-15ms latency on 1M+ events/day with full audit trail.',
    tags: ['Python', 'FastAPI', 'Kafka', 'TensorFlow', 'AWS'],
    stat1: { label: 'Latency', value: '<15ms' },
    stat2: { label: 'Events/day', value: '1M+' },
    color: '#00FF7F',
  },
  {
    id: '03',
    title: 'DevPortal',
    type: 'Developer Tools',
    description:
      'Internal developer portal unifying 30+ microservices. Auto-generated API docs, service catalog, and one-click env provisioning.',
    tags: ['React', 'GraphQL', 'Kubernetes', 'Terraform', 'Vault'],
    stat1: { label: 'Services', value: '30+' },
    stat2: { label: 'Deploy time', value: '↓ 80%' },
    color: '#00BFFF',
  },
  {
    id: '04',
    title: 'HealthSync',
    type: 'HealthTech · Mobile',
    description:
      'HIPAA-compliant telemedicine platform. End-to-end encrypted video consultations, e-prescriptions, and EHR integrations.',
    tags: ['React Native', 'Node.js', 'WebRTC', 'FHIR', 'GCP'],
    stat1: { label: 'Encryption', value: 'E2E' },
    stat2: { label: 'Compliance', value: 'HIPAA' },
    color: '#00FF7F',
  },
];

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      className="glass card-glow rounded-2xl p-7 relative overflow-hidden group flex flex-col gap-5"
    >
      {/* Ambient glow */}
      <div
        className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-700"
        style={{ background: project.color }}
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span
              className="font-fira text-[11px] tracking-widest"
              style={{ color: project.color }}
            >
              #{project.id}
            </span>
            <span className="font-inter text-xs text-text-muted border border-white/10 rounded px-2 py-0.5">
              {project.type}
            </span>
          </div>
          <h3 className="font-poppins font-black text-2xl text-text-primary group-hover:text-white transition-colors">
            {project.title}
          </h3>
        </div>

        {/* Arrow icon */}
        <div
          className="w-10 h-10 rounded-full border flex items-center justify-center flex-shrink-0 opacity-40 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"
          style={{ borderColor: project.color, color: project.color }}
        >
          ↗
        </div>
      </div>

      {/* Description */}
      <p className="font-inter text-sm text-text-muted leading-relaxed">
        {project.description}
      </p>

      {/* Stats */}
      <div className="flex gap-6">
        <div>
          <div
            className="font-poppins font-bold text-xl"
            style={{ color: project.color }}
          >
            {project.stat1.value}
          </div>
          <div className="font-inter text-xs text-text-muted">{project.stat1.label}</div>
        </div>
        <div className="w-px bg-white/10" />
        <div>
          <div
            className="font-poppins font-bold text-xl"
            style={{ color: project.color }}
          >
            {project.stat2.value}
          </div>
          <div className="font-inter text-xs text-text-muted">{project.stat2.label}</div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="tech-tag">{tag}</span>
        ))}
      </div>

      {/* Bottom border accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
      />
    </motion.div>
  );
}

export default function ProjectsSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true });

  return (
    <section id="projects" className="relative py-28 px-6 lg:px-12 bg-[#161c27]">
      {/* Diagonal separator */}
      <div
        className="absolute top-0 left-0 right-0 h-16 bg-bg"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 0)' }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-highlight" />
            <span className="font-fira text-highlight text-xs tracking-[0.3em] uppercase">
              Case Studies
            </span>
            <div className="w-8 h-px bg-highlight" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-poppins font-black text-4xl md:text-5xl lg:text-6xl text-text-primary"
          >
            Featured <span className="text-highlight text-glow-green">Projects</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <button className="font-poppins font-semibold text-accent border border-accent/30 px-8 py-3 rounded-lg hover:bg-accent/10 hover:border-accent transition-all duration-300 group">
            View All Projects
            <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}

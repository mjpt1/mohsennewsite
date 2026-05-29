'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const TECH_CATEGORIES = [
  {
    category: 'Frontend',
    icon: '◈',
    items: [
      { name: 'Next.js', level: 98 },
      { name: 'React', level: 97 },
      { name: 'TypeScript', level: 96 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Framer Motion', level: 88 },
    ],
  },
  {
    category: 'Backend',
    icon: '⬡',
    items: [
      { name: 'Node.js', level: 95 },
      { name: 'Python / FastAPI', level: 92 },
      { name: 'GraphQL', level: 90 },
      { name: 'PostgreSQL', level: 93 },
      { name: 'Redis', level: 88 },
    ],
  },
  {
    category: 'Infrastructure',
    icon: '◉',
    items: [
      { name: 'Docker / K8s', level: 91 },
      { name: 'AWS', level: 89 },
      { name: 'Terraform', level: 84 },
      { name: 'CI/CD (GH Actions)', level: 93 },
      { name: 'Monitoring', level: 87 },
    ],
  },
  {
    category: 'AI / ML',
    icon: '⬢',
    items: [
      { name: 'OpenAI API', level: 94 },
      { name: 'LangChain', level: 88 },
      { name: 'Vector DBs', level: 85 },
      { name: 'Fine-tuning', level: 80 },
      { name: 'TensorFlow', level: 78 },
    ],
  },
];

const TECH_LOGOS = [
  'Next.js', 'React', 'TypeScript', 'Python', 'Node.js',
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'PostgreSQL',
  'Redis', 'GraphQL', 'TensorFlow', 'Terraform', 'Git',
];

function SkillBar({ name, level, index, inView }: { name: string; level: number; index: number; inView: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <span className="font-fira text-xs text-text-muted">{name}</span>
        <span className="font-fira text-xs text-accent opacity-60">{level}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, var(--accent), var(--highlight))`,
            boxShadow: `0 0 8px rgba(0, 191, 255, 0.4)`,
          }}
        />
      </div>
    </div>
  );
}

function TechCategory({ cat, catIndex }: { cat: typeof TECH_CATEGORIES[0]; catIndex: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: catIndex * 0.1 }}
      className="glass rounded-xl p-6 flex flex-col gap-5"
    >
      <div className="flex items-center gap-3">
        <span className="text-xl text-accent">{cat.icon}</span>
        <h3 className="font-poppins font-bold text-text-primary">{cat.category}</h3>
      </div>
      <div className="flex flex-col gap-3">
        {cat.items.map((item, i) => (
          <SkillBar key={item.name} name={item.name} level={item.level} index={i} inView={inView} />
        ))}
      </div>
    </motion.div>
  );
}

export default function TechStackSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true });
  const logoRef = useRef<HTMLDivElement>(null);
  const logoInView = useInView(logoRef, { once: true });

  return (
    <section id="techstack" className="relative py-28 px-6 lg:px-12">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-accent" />
            <span className="font-fira text-accent text-xs tracking-[0.3em] uppercase">
              Arsenal
            </span>
            <div className="w-8 h-px bg-accent" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-poppins font-black text-4xl md:text-5xl lg:text-6xl text-text-primary"
          >
            Tech <span className="text-accent text-glow">Stack</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 font-inter text-text-muted text-lg max-w-xl mx-auto"
          >
            Battle-tested tools. Production-proven at scale.
          </motion.p>
        </div>

        {/* Skill grids */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {TECH_CATEGORIES.map((cat, i) => (
            <TechCategory key={cat.category} cat={cat} catIndex={i} />
          ))}
        </div>

        {/* Floating logo chips */}
        <div ref={logoRef} className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={logoInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {[...TECH_LOGOS, ...TECH_LOGOS].map((tech, i) => (
              <motion.div
                key={`${tech}-${i}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={logoInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: (i % TECH_LOGOS.length) * 0.04 }}
                whileHover={{ scale: 1.1, y: -3 }}
                className="flex-shrink-0 tech-tag cursor-default select-none py-2 px-4 text-sm"
              >
                {tech}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

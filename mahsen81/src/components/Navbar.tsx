'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Tech Stack', href: '#techstack' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setActiveLink(href);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-500
          ${scrolled
            ? 'bg-[#1A202C]/80 backdrop-blur-xl border-b border-[rgba(0,191,255,0.1)] shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
            : 'bg-transparent'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-[rgba(0,191,255,0.3)] group-hover:border-accent transition-colors duration-300">
              <Image
                src="/mahsenlogo.jpg"
                alt="mahsen81 logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <span className="font-poppins font-bold text-lg tracking-tight">
              <span className="text-text-primary">mahsen</span>
              <span className="text-accent">81</span>
            </span>
          </motion.a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => handleNav(link.href)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.3 }}
                className={`
                  relative font-inter text-sm font-medium tracking-wide
                  transition-colors duration-200 group
                  ${activeLink === link.href ? 'text-accent' : 'text-text-muted hover:text-text-primary'}
                `}
              >
                {link.label}
                <span className={`
                  absolute -bottom-0.5 left-0 h-px bg-accent
                  transition-all duration-300
                  ${activeLink === link.href ? 'w-full' : 'w-0 group-hover:w-full'}
                `} />
              </motion.button>
            ))}

            {/* CTA */}
            <motion.a
              href="#contact"
              onClick={() => handleNav('#contact')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="ml-4 px-5 py-2 rounded-md font-poppins text-sm font-semibold text-bg bg-accent hover:bg-accent/90 transition-all duration-200 shadow-[0_0_20px_rgba(0,191,255,0.3)] hover:shadow-[0_0_30px_rgba(0,191,255,0.5)]"
            >
              Get in Touch
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 group"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-text-muted transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-4 h-0.5 bg-text-muted transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2 w-6' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-[#0d1117]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => handleNav(link.href)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="font-poppins text-3xl font-bold text-text-primary hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </motion.button>
            ))}
            <motion.a
              href="#contact"
              onClick={() => handleNav('#contact')}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-4 px-8 py-3 rounded-md bg-accent text-bg font-poppins font-bold text-lg"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

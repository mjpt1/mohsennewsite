'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative py-10 px-6 bg-[#0d1117] border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Logo text */}
        <div className="flex items-center gap-2">
          <span className="font-poppins font-bold text-text-primary text-sm">
            mahsen<span className="text-accent">81</span>
          </span>
          <span className="text-text-muted/30 text-xs">·</span>
          <span className="font-fira text-xs text-text-muted/50">Engineering Digital Futures</span>
        </div>

        {/* Center: Copyright */}
        <p className="font-inter text-xs text-text-muted text-center">
          © 2026 mahsen81. All rights reserved.
        </p>

        {/* Right: Links */}
        <div className="flex items-center gap-6">
          {['Privacy', 'Terms', 'mahsen81.ir'].map((link) => (
            <a
              key={link}
              href="#"
              className="font-inter text-xs text-text-muted hover:text-accent transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    </footer>
  );
}

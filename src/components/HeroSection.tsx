'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ویدیو: ۱۲ ثانیه | هر ثانیه = ۵۰۰px اسکرول → ۶۰۰۰px کل
const SCROLL_PX = 6000;

const OVERLAYS = [
  { id: 'a', from: 0.05, to: 0.25, h: 'mahsen81',         s: 'Engineering Digital Futures' },
  { id: 'b', from: 0.28, to: 0.48, h: 'Innovative Code.',  s: 'Scalable Solutions.'         },
  { id: 'c', from: 0.52, to: 0.72, h: 'Where Logic',       s: 'Meets Creativity.'           },
  { id: 'd', from: 0.76, to: 1.00, h: 'Welcome to',        s: 'mahsen81.ir'                 },
];

function opacity(p: number, from: number, to: number) {
  const fade = (to - from) * 0.28;
  if (p < from || p > to) return 0;
  if (p < from + fade) return (p - from) / fade;
  if (p > to   - fade) return (to - p)  / fade;
  return 1;
}

export default function HeroSection() {
  const outerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef   = useRef<number>(0);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    function tick() {
      const outer = outerRef.current;
      const vid   = videoRef.current;
      if (!outer) return;

      // getBoundingClientRect().top = distance from viewport top
      // Negatief zodra de section voorbij de bovenkant gescrolld is
      const rect     = outer.getBoundingClientRect();
      const scrolled = -rect.top;                        // px voorbij top
      const p        = Math.max(0, Math.min(1, scrolled / SCROLL_PX));

      setProg(p);

      if (vid && vid.readyState >= 1 && vid.duration > 0) {
        const t = p * vid.duration;
        if (Math.abs(vid.currentTime - t) > 0.01) {
          vid.currentTime = t;
        }
      }
    }

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Meteen uitvoeren zodat beginwaarde klopt
    requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      id="hero"
      style={{ height: `calc(100vh + ${SCROLL_PX}px)` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* ── Video ── */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src="/hero.mp4"
          muted
          playsInline
          preload="auto"
        />

        {/* ── Overlays ── */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/65 z-10" />
        <div className="absolute inset-0 grid-bg z-10 opacity-40" />

        {/* Hoeken */}
        <div className="absolute top-20 left-6  z-20 w-8 h-8 border-t-2 border-l-2 border-accent opacity-50" />
        <div className="absolute top-20 right-6 z-20 w-8 h-8 border-t-2 border-r-2 border-accent opacity-50" />
        <div className="absolute bottom-10 left-6  z-20 w-8 h-8 border-b-2 border-l-2 border-accent opacity-50" />
        <div className="absolute bottom-10 right-6 z-20 w-8 h-8 border-b-2 border-r-2 border-accent opacity-50" />

        {/* Voortgangsbalk */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-30">
          <div className="h-full bg-accent" style={{ width: `${prog * 100}%`, transition: 'none' }} />
        </div>

        {/* % label + scroll-pijl */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1">
          <span className="font-fira text-[10px] text-accent/60 tracking-widest">
            {Math.round(prog * 100)}%
          </span>
          {prog < 0.02 && (
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="w-px h-8 bg-gradient-to-b from-accent/60 to-transparent mt-1"
            />
          )}
        </div>

        {/* ── Intro (voor scrollen) ── */}
        <AnimatePresence>
          {prog < 0.04 && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-6 pointer-events-none"
            >
              <p className="font-fira text-accent/70 text-sm tracking-[0.4em] mb-5 uppercase">
                // Premium Software Solutions
              </p>
              <h1 className="font-poppins font-black text-7xl md:text-8xl lg:text-9xl leading-none text-text-primary text-glow">
                mahsen<span className="text-accent">81</span>
              </h1>
              <p className="mt-5 font-inter text-text-muted text-lg">
                Scroll to explore ↓
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Scroll-tekst overlays ── */}
        {OVERLAYS.map((o) => {
          const op = opacity(prog, o.from, o.to);
          if (op < 0.01) return null;
          return (
            <div
              key={o.id}
              className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-6 pointer-events-none"
              style={{ opacity: op }}
            >
              <div className="w-16 h-px bg-accent mb-6" />
              <h2 className="font-poppins font-black text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight text-text-primary text-glow">
                {o.h}
              </h2>
              <p className="mt-3 font-poppins font-semibold text-2xl md:text-3xl text-accent">
                {o.s}
              </p>
              <p className="mt-6 font-fira text-[11px] text-text-muted tracking-[0.3em] uppercase opacity-50">
                mahsen81.ir
              </p>
            </div>
          );
        })}

      </div>
    </div>
  );
}

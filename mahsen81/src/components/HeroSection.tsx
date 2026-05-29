'use client';

import { useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useDevice } from '@/hooks/useDevice';

// Text overlays: [startProgress, endProgress, text, subtext?]
const TEXT_OVERLAYS = [
  {
    id: 'a',
    start: 0.15,
    peak: 0.20,
    end: 0.28,
    headline: 'mahsen81',
    sub: 'Engineering Digital Futures',
  },
  {
    id: 'b',
    start: 0.38,
    peak: 0.43,
    end: 0.52,
    headline: 'Innovative Code.',
    sub: 'Scalable Solutions.',
  },
  {
    id: 'c',
    start: 0.65,
    peak: 0.72,
    end: 0.82,
    headline: 'Where Logic',
    sub: 'Meets Creativity.',
  },
  {
    id: 'd',
    start: 0.88,
    peak: 0.93,
    end: 1.0,
    headline: 'Welcome to',
    sub: 'mahsen81.ir',
  },
];

function getOpacity(progress: number, start: number, peak: number, end: number): number {
  if (progress < start || progress > end) return 0;
  if (progress <= peak) return (progress - start) / (peak - start);
  return 1 - (progress - peak) / (end - peak);
}

// Mobile: image sequence fallback renderer
function MobileHeroCanvas({ progress }: { progress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef(0);
  const TOTAL_FRAMES = 60;

  useEffect(() => {
    // Preload image sequence frames
    // In production these would be /public/frames/frame_001.jpg etc.
    // Here we fall back gracefully with a gradient if frames aren't present
    const frames: HTMLImageElement[] = [];
    let loaded = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new window.Image();
      const padded = String(i).padStart(3, '0');
      img.src = `/frames/frame_${padded}.jpg`;
      img.onload = () => {
        loaded++;
        loadedRef.current = loaded;
      };
      frames.push(img);
    }
    framesRef.current = frames;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frameIndex = Math.min(
      Math.floor(progress * (TOTAL_FRAMES - 1)),
      TOTAL_FRAMES - 1
    );
    const frame = framesRef.current[frameIndex];

    if (frame && frame.complete && frame.naturalWidth > 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);
    } else {
      // Fallback: render an animated gradient
      const hue = progress * 200 + 200;
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, `hsl(${hue}, 80%, 8%)`);
      gradient.addColorStop(0.5, `hsl(${hue + 30}, 60%, 12%)`);
      gradient.addColorStop(1, '#1A202C');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw grid lines
      ctx.strokeStyle = `rgba(0, 191, 255, ${0.05 + progress * 0.1})`;
      ctx.lineWidth = 0.5;
      const step = 40;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    }
  }, [progress]);

  return (
    <canvas
      ref={canvasRef}
      width={390}
      height={844}
      className="absolute inset-0 w-full h-full object-cover"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const { isMobile, isIOS, isReady } = useDevice();
  const rafRef = useRef<number | null>(null);

  const updateProgress = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const sectionTop = -rect.top;
    const scrollable = rect.height - window.innerHeight;
    const progress = Math.max(0, Math.min(1, sectionTop / scrollable));

    setScrollProgress(progress);

    // Sync video
    const video = videoRef.current;
    if (video && video.duration && !isMobile) {
      const targetTime = progress * video.duration;
      if (Math.abs(video.currentTime - targetTime) > 0.016) {
        video.currentTime = targetTime;
      }
    }
  }, [isMobile]);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateProgress]);

  const activeOverlay = TEXT_OVERLAYS.find(
    (o) => scrollProgress >= o.start && scrollProgress <= o.end
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{ height: '400vh' }}
      className="relative"
    >
      {/* Sticky container */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden scan-container"
      >
        {/* ─── Desktop: MP4 scroll-scrubbed ─── */}
        {isReady && !isMobile && (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            src="/hero.mp4"
            muted
            playsInline
            preload="auto"
            onCanPlayThrough={() => setVideoReady(true)}
          />
        )}

        {/* ─── Mobile: Canvas image sequence ─── */}
        {isReady && isMobile && (
          <MobileHeroCanvas progress={scrollProgress} />
        )}

        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-bg/80 z-10" />

        {/* Grid pattern */}
        <div className="absolute inset-0 grid-bg z-10 opacity-60" />

        {/* Corner scan decoration */}
        <div className="absolute top-20 left-6 z-20 opacity-40">
          <div className="w-8 h-8 border-t-2 border-l-2 border-accent" />
        </div>
        <div className="absolute top-20 right-6 z-20 opacity-40">
          <div className="w-8 h-8 border-t-2 border-r-2 border-accent" />
        </div>
        <div className="absolute bottom-8 left-6 z-20 opacity-40">
          <div className="w-8 h-8 border-b-2 border-l-2 border-accent" />
        </div>
        <div className="absolute bottom-8 right-6 z-20 opacity-40">
          <div className="w-8 h-8 border-b-2 border-r-2 border-accent" />
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/5 z-30">
          <motion.div
            className="h-full bg-accent"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>

        {/* Scroll progress indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2">
          <span className="font-fira text-[10px] text-accent/50 tracking-widest">
            {Math.round(scrollProgress * 100)}%
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-0.5 h-8 bg-gradient-to-b from-accent/60 to-transparent rounded"
          />
        </div>

        {/* ─── Text overlays ─── */}
        <AnimatePresence mode="wait">
          {TEXT_OVERLAYS.map((overlay) => {
            const opacity = getOpacity(scrollProgress, overlay.start, overlay.peak, overlay.end);
            if (opacity <= 0) return null;

            return (
              <motion.div
                key={overlay.id}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6 text-center pointer-events-none"
              >
                {/* Decorative line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="w-16 h-px bg-accent mb-6"
                />

                {/* Headline */}
                <h1
                  className="font-poppins font-black text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight text-glow"
                  style={{ color: '#E2E8F0' }}
                >
                  {overlay.headline}
                </h1>

                {/* Subtext */}
                <p
                  className="mt-3 font-poppins font-semibold text-2xl md:text-3xl lg:text-4xl"
                  style={{ color: 'var(--accent)' }}
                >
                  {overlay.sub}
                </p>

                {/* Decorative bottom element */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 0.3 }}
                  className="mt-8 font-fira text-xs text-text-muted tracking-[0.3em] uppercase"
                >
                  mahsen81.ir
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Initial hero content (visible at 0% scroll) */}
        {scrollProgress < 0.12 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center pointer-events-none px-6"
          >
            <div className="font-fira text-accent/70 text-sm tracking-[0.4em] mb-4 uppercase">
              // Premium Software Solutions
            </div>
            <h1 className="font-poppins font-black text-6xl md:text-8xl lg:text-9xl leading-none text-text-primary text-glow">
              mahsen<span className="text-accent">81</span>
            </h1>
            <p className="mt-4 font-inter text-text-muted text-lg md:text-xl max-w-xl">
              Scroll to explore
            </p>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-12 flex flex-col items-center gap-1"
            >
              <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

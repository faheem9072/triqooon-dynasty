import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Compass, Building2 } from 'lucide-react';
import { useDynasty } from '../../context/DynastyContext';

export const CinematicHero: React.FC = () => {
  const { settings } = useDynasty();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 800], [0, 180]);
  const opacityHero = useTransform(scrollY, [0, 600], [1, 0.2]);

  // Canvas convergence animation: 3 light beams converging into central structure
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let step = 0;
    const render = () => {
      step += 0.015;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height * 0.42;

      // Draw subtle architectural grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Three beams representing our 3 core divisions converging into Triqooon Dynasty
      const origins = [
        { x: width * 0.18, y: height * 0.15 },
        { x: width * 0.5, y: height * 0.05 },
        { x: width * 0.82, y: height * 0.15 },
      ];

      origins.forEach((origin, idx) => {
        const pulse = Math.sin(step + idx * 2) * 0.15 + 0.85;

        const grad = ctx.createLinearGradient(origin.x, origin.y, centerX, centerY);
        grad.addColorStop(0, `rgba(197, 168, 128, ${0.4 * pulse})`);
        grad.addColorStop(0.7, `rgba(226, 209, 184, ${0.6 * pulse})`);
        grad.addColorStop(1, 'rgba(197, 168, 128, 0.9)');

        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(centerX, centerY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(origin.x, origin.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#C5A880';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(origin.x, origin.y, 10 * pulse, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(197, 168, 128, 0.3)';
        ctx.stroke();
      });

      const centralGlow = ctx.createRadialGradient(
        centerX,
        centerY,
        2,
        centerX,
        centerY,
        90
      );
      centralGlow.addColorStop(0, 'rgba(226, 209, 184, 0.45)');
      centralGlow.addColorStop(0.5, 'rgba(197, 168, 128, 0.12)');
      centralGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.beginPath();
      ctx.arc(centerX, centerY, 90, 0, Math.PI * 2);
      ctx.fillStyle = centralGlow;
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    setIsLoaded(true);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('short-intro-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dynasty-950 pt-20"
    >
      {/* Background Architectural Render: Proudly shown as TRIAQOOON DYNASTY GLOBAL HEADQUARTERS */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-luminosity filter contrast-125"
          style={{ backgroundImage: "url('/assets/images/triaqoon-citadel-aerial.jpg')" }}
        />
        {/* Layered gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-dynasty-950 via-dynasty-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dynasty-950 via-dynasty-950/60 to-dynasty-950" />
        
        {/* Luminous Glassmorphic Color Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] ambient-glow-purple blur-[90px] pointer-events-none opacity-60" />
        <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] ambient-glow-blue blur-[90px] pointer-events-none opacity-50" />
        <div className="absolute bottom-1/4 left-1/3 w-[600px] h-[600px] ambient-glow-gold blur-[100px] pointer-events-none opacity-40" />
      </motion.div>

      {/* Interactive Canvas Convergence of 3 Light Beams */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-1 pointer-events-none opacity-60"
      />

      {/* Hero Content Container */}
      <motion.div
        style={{ opacity: opacityHero }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center pt-8 pb-16"
      >
        {/* Top Headquarters Pill with Glassmorphism */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="inline-flex items-center space-x-3 px-4 py-2 rounded-full glass-card mb-8 shadow-2xl"
        >
          <Building2 className="w-3.5 h-3.5 text-dynasty-gold" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-dynasty-gold-light font-medium">
            {settings.primaryStatement}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-dynasty-gold animate-ping" />
        </motion.div>

        {/* Staggered Cinematic Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.12] uppercase mb-6"
        >
          <span className="text-gold-gradient block">{settings.heroHeadline}</span>
        </motion.h1>

        {/* Tagline Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-base sm:text-xl md:text-2xl text-[#F5F5F7] tracking-[0.18em] uppercase mb-6"
        >
          {settings.primaryStatement}
        </motion.p>

        {/* Supporting Statement */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-zinc-300 font-light max-w-3xl leading-relaxed mb-12 tracking-wide"
        >
          {settings.heroSupportingText}
        </motion.p>

        {/* Glassmorphic Call To Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto"
        >
          <Link
            to="/ventures"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-sm bg-gradient-to-r from-dynasty-gold-light via-dynasty-gold to-dynasty-gold-dark text-dynasty-950 font-semibold text-xs uppercase tracking-[0.22em] shadow-[0_0_35px_rgba(197,168,128,0.3)] hover:shadow-[0_0_45px_rgba(197,168,128,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <span>EXPLORE OUR DYNASTY</span>
            <ChevronRight className="w-4 h-4" />
          </Link>

          <Link
            to="/vision"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-sm glass-card text-zinc-200 hover:text-white hover:border-dynasty-gold/60 font-semibold text-xs uppercase tracking-[0.22em] transition-all duration-300"
          >
            <Compass className="w-4 h-4 text-dynasty-gold" />
            <span>OUR VISION</span>
          </Link>
        </motion.div>

        {/* Core Divisions Glass Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="mt-16 pt-8 w-full max-w-4xl grid grid-cols-2 lg:grid-cols-4 gap-4 text-center"
        >
          <div className="glass-card p-4 rounded-sm">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-zinc-400 block">Division I</span>
            <span className="text-xs uppercase font-display tracking-[0.14em] text-white font-semibold mt-1 block">Web Solutions</span>
          </div>
          <div className="glass-card p-4 rounded-sm">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-zinc-400 block">Division II</span>
            <span className="text-xs uppercase font-display tracking-[0.14em] text-white font-semibold mt-1 block">Wooobey Toys</span>
          </div>
          <div className="glass-card p-4 rounded-sm">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-zinc-400 block">Division III</span>
            <span className="text-xs uppercase font-display tracking-[0.14em] text-white font-semibold mt-1 block">Smart Displays</span>
          </div>
          <a
            href="https://getfindo.com"
            target="_blank"
            rel="noreferrer"
            className="glass-card glass-card-hover p-4 rounded-sm block"
          >
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-dynasty-gold block">Ongoing • Electronics</span>
            <span className="text-xs uppercase font-display tracking-[0.14em] text-white font-semibold mt-1 block">Findo (getfindo.com)</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Cinematic Scroll Indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 text-zinc-400 hover:text-dynasty-gold transition-colors group cursor-pointer"
        aria-label="Scroll to content"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-mono font-medium">Scroll</span>
        <div className="w-5 h-9 rounded-full border border-white/20 flex items-start justify-center p-1 group-hover:border-dynasty-gold/60 transition-colors">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-dynasty-gold"
          />
        </div>
      </motion.button>
    </div>
  );
};

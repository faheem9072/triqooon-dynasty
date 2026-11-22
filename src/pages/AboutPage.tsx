import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Building, Layers, ArrowUpRight, Users, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../context/DynastyContext';

export const AboutPage: React.FC = () => {
  const { settings } = useDynasty();

  return (
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Hero Header */}
      <section className="relative py-20 overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 filter blur-xs contrast-125"
          style={{ backgroundImage: "url('/assets/images/triaqoon-citadel-aerial.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dynasty-950 via-dynasty-950/85 to-dynasty-950" />
        
        {/* Luminous Glow */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] ambient-glow-purple blur-[120px] pointer-events-none opacity-40" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-card text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-6">
            <Shield className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Institutional Identity & Governance</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F5F5F7] mb-6">
            ABOUT TRIAQOOON DYNASTY
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-light max-w-3xl mx-auto leading-relaxed">
            {settings.brandName} is an independent, multi-venture business group founded by three partners committed to building, acquiring, and scaling commercial ventures into a cohesive, high-impact global enterprise.
          </p>
        </div>
      </section>

      {/* Brand Foundation Matrix with Glassmorphism */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="p-7 rounded-xl glass-card glass-card-hover">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-dynasty-gold block mb-2">
              Vision Statement
            </span>
            <p className="font-display font-semibold text-lg text-white mb-2">
              "{settings.visionMainStatement}"
            </p>
            <p className="text-xs text-zinc-400 font-light">
              Our perpetual north star guiding long-term capital and resource distribution.
            </p>
          </div>

          <div className="p-7 rounded-xl glass-card glass-card-hover">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-dynasty-gold block mb-2">
              Mission Statement
            </span>
            <p className="font-display font-semibold text-lg text-white mb-2">
              "{settings.missionStatement}"
            </p>
            <p className="text-xs text-zinc-400 font-light">
              Relentless pursuit of commercial innovation, high leverage, and sustainable value.
            </p>
          </div>

          <div className="p-7 rounded-xl glass-card glass-card-hover">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-dynasty-gold block mb-2">
              Brand Philosophy
            </span>
            <p className="font-display font-semibold text-lg text-white mb-2">
              "{settings.philosophy}"
            </p>
            <p className="text-xs text-zinc-400 font-light">
              Disciplined foresight, agile engineering, and unbounded scalable growth.
            </p>
          </div>

          <div className="p-7 rounded-xl glass-card glass-card-hover">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-dynasty-gold block mb-2">
              Primary Declaration
            </span>
            <p className="font-display font-semibold text-lg text-white mb-2">
              "{settings.primaryStatement}"
            </p>
            <p className="text-xs text-zinc-400 font-light">
              {settings.secondaryStatement} — Three co-founders operating with absolute alignment.
            </p>
          </div>
        </div>

        {/* Architectural Citadel Spotlight: Proudly Highlighting TRIAQOOON HEADQUARTERS */}
        <div className="rounded-xl glass-card p-8 sm:p-12 mb-20 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block">
                The Group Citadel
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-wider text-white">
                TRIAQOOON DYNASTY GLOBAL HEADQUARTERS
              </h2>
              <p className="text-sm text-zinc-300 font-light leading-relaxed">
                The TRIAQOOON DYNASTY Headquarters estate represents the sovereign home and strategic base for the group. Designed as a neoclassical citadel, it stands as the central hub where founders Rahmatullah, Faheem, and Refnise govern group assets, incubate new brands, and direct global venture scaling.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="p-4 rounded-lg glass-pill">
                  <span className="font-mono text-xl font-bold text-dynasty-gold-light block">3 Pillars</span>
                  <span className="text-xs text-zinc-400 font-mono">Founding Equilibrium</span>
                </div>
                <div className="p-4 rounded-lg glass-pill">
                  <span className="font-mono text-xl font-bold text-dynasty-gold-light block">Sovereign HQ</span>
                  <span className="text-xs text-zinc-400 font-mono">Conglomerate Command</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="/assets/images/triaqoon-hq-front.jpg"
                  alt="TRIAQOOON DYNASTY HQ"
                  className="w-full h-full object-cover filter contrast-110 hover:scale-105 transition-all duration-700"
                />
                <div className="absolute bottom-3 left-3 right-3 p-3 glass-card rounded-lg text-[10px] font-mono text-zinc-300 flex justify-between items-center">
                  <span>TRIAQOOON DYNASTY HEADQUARTERS</span>
                  <span className="text-dynasty-gold font-bold">SOVEREIGN ESTATE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Strategic Governance Structure with Glassmorphism */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block mb-2">
              Group Architecture
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-white">
              The Parent & Venture Synergy Model
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 glass-card rounded-xl">
              <div className="w-12 h-12 rounded-xl glass-pill flex items-center justify-center text-dynasty-gold mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base uppercase text-white mb-2">
                1. Central Governance
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                The three founders provide overarching capital allocation, brand thesis validation, and operational governance across every current and upcoming initiative.
              </p>
            </div>

            <div className="p-7 glass-card rounded-xl">
              <div className="w-12 h-12 rounded-xl glass-pill flex items-center justify-center text-dynasty-gold mb-4">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base uppercase text-white mb-2">
                2. Autonomous Brand Units
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                Each product venture (such as KORE, WOOOBEY, and TRENDOOOX) operates with independent product identities, dedicated consumer channels, and specialized market positioning.
              </p>
            </div>

            <div className="p-7 glass-card rounded-xl">
              <div className="w-12 h-12 rounded-xl glass-pill flex items-center justify-center text-dynasty-gold mb-4">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base uppercase text-white mb-2">
                3. Compounding Ecosystem
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                Wins in one vertical provide technical capabilities, cross-promotional reach, and institutional intelligence that accelerate every future venture launched.
              </p>
            </div>
          </div>
        </div>

        {/* Action Link to Founders */}
        <div className="mt-16 text-center">
          <Link
            to="/founders"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-dynasty-gold-light via-dynasty-gold to-dynasty-gold-dark text-dynasty-950 font-semibold text-xs uppercase tracking-[0.2em] rounded-sm hover:brightness-110 transition-all shadow-[0_0_25px_rgba(197,168,128,0.25)]"
          >
            <span>Meet The Three Founders</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

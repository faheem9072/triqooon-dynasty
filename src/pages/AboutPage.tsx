import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Building, Target, Layers, ArrowUpRight, Compass, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../context/DynastyContext';

export const AboutPage: React.FC = () => {
  const { settings, founders, ventures } = useDynasty();

  return (
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Hero Header */}
      <section className="relative py-20 overflow-hidden border-b border-zinc-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 filter blur-xs contrast-125"
          style={{ backgroundImage: "url('/assets/images/triaqoon-citadel-aerial.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dynasty-950 via-dynasty-950/90 to-dynasty-950" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-6">
            <Shield className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Institutional Identity & Governance</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F5F5F7] mb-6">
            ABOUT TRIAQOON DYNASTY
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-light max-w-3xl mx-auto leading-relaxed">
            {settings.brandName} is an independent, multi-venture business group founded by three partners committed to building, acquiring, and scaling commercial ventures into a cohesive, high-impact global enterprise.
          </p>
        </div>
      </section>

      {/* Brand Foundation Matrix */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="p-6 rounded-sm bg-dynasty-900/60 border border-zinc-800">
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

          <div className="p-6 rounded-sm bg-dynasty-900/60 border border-zinc-800">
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

          <div className="p-6 rounded-sm bg-dynasty-900/60 border border-zinc-800">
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

          <div className="p-6 rounded-sm bg-dynasty-900/60 border border-zinc-800">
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

        {/* Architectural Citadel Spotlight */}
        <div className="rounded-sm bg-dynasty-900/40 border border-zinc-800 p-8 sm:p-12 mb-20 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block">
                The Monumental Vision
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-wider text-white">
                Architecting For Decades, Not Cycles
              </h2>
              <p className="text-sm text-zinc-300 font-light leading-relaxed">
                TRIAQOON DYNASTY is structured to eliminate the vulnerabilities common to isolated single-product startups. By operating as a parent holding matrix, the group incubates independent brands while retaining unified strategic governance, cross-venture operational muscle, and collective balance sheet stability.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
                <div>
                  <span className="font-mono text-xl font-bold text-dynasty-gold-light block">3 Pillars</span>
                  <span className="text-xs text-zinc-400 font-mono">Founding Equilibrium</span>
                </div>
                <div>
                  <span className="font-mono text-xl font-bold text-dynasty-gold-light block">Multi-Venture</span>
                  <span className="text-xs text-zinc-400 font-mono">Portfolio Resilience</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-sm overflow-hidden border border-zinc-800 shadow-2xl">
                <img
                  src="/assets/images/triaqoon-hq-front.jpg"
                  alt="Triaqoon Dynasty HQ Architectural Concept"
                  className="w-full h-full object-cover filter contrast-110 hover:scale-105 transition-all duration-700"
                />
                <div className="absolute bottom-3 left-3 right-3 p-3 bg-dynasty-950/80 backdrop-blur-md rounded border border-zinc-800 text-[10px] font-mono text-zinc-400 flex justify-between items-center">
                  <span>TRIAQOON DYNASTY HQ CONCEPT</span>
                  <span className="text-dynasty-gold">PRIVATE CITADEL</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Strategic Governance Structure */}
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
            <div className="p-6 bg-dynasty-900/60 border border-zinc-800 rounded-sm">
              <div className="w-10 h-10 rounded bg-dynasty-950 border border-zinc-800 flex items-center justify-center text-dynasty-gold mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-base uppercase text-white mb-2">
                1. Central Governance
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                The three founders provide overarching capital allocation, brand thesis validation, and operational governance across every current and upcoming initiative.
              </p>
            </div>

            <div className="p-6 bg-dynasty-900/60 border border-zinc-800 rounded-sm">
              <div className="w-10 h-10 rounded bg-dynasty-950 border border-zinc-800 flex items-center justify-center text-dynasty-gold mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-base uppercase text-white mb-2">
                2. Autonomous Brand Units
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Each venture (such as KORE, WOOOBEY, and TRENDOOOX) is given independent operating models, dedicated customer channels, and targeted positioning.
              </p>
            </div>

            <div className="p-6 bg-dynasty-900/60 border border-zinc-800 rounded-sm">
              <div className="w-10 h-10 rounded bg-dynasty-950 border border-zinc-800 flex items-center justify-center text-dynasty-gold mb-4">
                <Building className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-base uppercase text-white mb-2">
                3. Compounding Ecosystem
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Wins in one vertical provide technical capabilities, cross-promotional reach, and institutional intelligence that accelerate every future venture launched.
              </p>
            </div>
          </div>
        </div>

        {/* Action Link to Founders */}
        <div className="mt-16 text-center">
          <Link
            to="/founders"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-dynasty-gold text-dynasty-950 font-semibold text-xs uppercase tracking-[0.2em] rounded-sm hover:brightness-110 transition-all shadow-[0_0_25px_rgba(197,168,128,0.2)]"
          >
            <span>Meet The Three Founders</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

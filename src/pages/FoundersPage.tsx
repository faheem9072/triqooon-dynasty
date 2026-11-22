import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles, Shield, Compass, Edit3, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../context/DynastyContext';
import { Founder } from '../types';

export const FoundersPage: React.FC = () => {
  const { founders, settings } = useDynasty();
  const [activeTab, setActiveTab] = useState<'all' | string>('all');

  return (
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Header */}
      <section className="relative py-20 overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 architectural-grid opacity-20 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Executive Leadership Triumvirate</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F5F5F7] mb-6">
            {settings.foundersHeadline}
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed">
            {settings.foundersStatement}
          </p>

          <div className="mt-6 flex justify-center">
            <span className="text-[11px] font-mono text-zinc-400 bg-dynasty-900 px-4 py-1.5 rounded-full border border-zinc-800">
              *All roles, biographies, and narratives are editable via the Executive Admin Console.
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {founders.map((founder, idx) => (
            <motion.div
              key={founder.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Portrait Side */}
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="relative group rounded-sm bg-dynasty-900 border border-zinc-800 hover:border-dynasty-gold/40 p-4 transition-all duration-500 shadow-2xl">
                  {/* Decorative Roman Numeral */}
                  <div className="absolute top-6 right-6 font-display font-bold text-4xl text-zinc-800 group-hover:text-dynasty-gold/30 transition-colors z-10">
                    0{idx + 1}
                  </div>

                  <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-dynasty-950 border border-zinc-800/80">
                    <img
                      src={founder.image || '/assets/images/founder-placeholder.svg'}
                      alt={founder.name}
                      className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dynasty-950 via-transparent to-transparent opacity-90" />

                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-dynasty-gold block">
                        Co-Founder • Pillar 0{idx + 1}
                      </span>
                      <h3 className="font-display font-bold text-2xl uppercase tracking-wider text-white">
                        {founder.name}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 font-mono">
                    <span>Executive Profile</span>
                    <Link
                      to="/admin"
                      className="inline-flex items-center space-x-1 text-dynasty-gold hover:text-white transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Bio</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Information Side */}
              <div className={`lg:col-span-7 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-dynasty-900 border border-zinc-800 text-[10px] font-mono uppercase tracking-[0.2em] text-dynasty-gold mb-3">
                    <span>Operational Equilibrium</span>
                  </div>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-wider text-white">
                    {founder.name}
                  </h2>
                  <h4 className="text-sm font-mono uppercase tracking-[0.18em] text-zinc-400 mt-1">
                    {founder.role}
                  </h4>
                </div>

                {/* Biography */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-500 block">
                    Biographical Overview
                  </span>
                  <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                    {founder.bio}
                  </p>
                </div>

                {/* Philosophy Callout */}
                <div className="p-6 rounded-sm bg-dynasty-900/60 border border-dynasty-gold/30 relative">
                  <Quote className="w-5 h-5 text-dynasty-gold/40 mb-2" />
                  <p className="text-sm sm:text-base italic font-serif text-dynasty-gold-light leading-relaxed">
                    "{founder.philosophy}"
                  </p>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block mt-3">
                    Guiding Executive Tenet
                  </span>
                </div>

                {/* Individual Story & Vision */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-500 block">
                    Individual Story & Long-Term Focus
                  </span>
                  <p className="text-sm text-zinc-400 font-light leading-relaxed">
                    {founder.story}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center space-x-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-sm bg-dynasty-900 border border-zinc-700 hover:border-dynasty-gold text-xs font-mono uppercase tracking-wider text-white transition-colors"
                  >
                    <span>Request Executive Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5 text-dynasty-gold" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* The Tri-Pillar Synergy Conclusion */}
        <div className="mt-28 p-8 sm:p-12 rounded-sm bg-dynasty-900/40 border border-dynasty-gold/30 text-center max-w-4xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-dynasty-gold block mb-3">
            The Three-Founder Compact
          </span>
          <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase text-white mb-4">
            Independent Strengths. Undivided Authority.
          </h3>
          <p className="text-sm text-zinc-300 font-light leading-relaxed max-w-2xl mx-auto mb-8">
            Each founder governs distinct areas of competence — strategy, operations, and innovation — creating a self-reinforcing triangular governance architecture that ensures rapid decision-making without strategic blind spots.
          </p>
          <Link
            to="/ventures"
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-gradient-to-r from-dynasty-gold-light via-dynasty-gold to-dynasty-gold-dark text-dynasty-950 font-semibold text-xs uppercase tracking-[0.2em] rounded-sm hover:brightness-110 shadow-lg"
          >
            <span>Explore The Ecosystem We Are Building</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

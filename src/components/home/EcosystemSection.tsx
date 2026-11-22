import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles, Filter, ExternalLink, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../../context/DynastyContext';
import { VentureStatus } from '../../types';

export const EcosystemSection: React.FC = () => {
  const { ventures, settings } = useDynasty();
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const filteredVentures = filterStatus === 'ALL'
    ? ventures
    : ventures.filter(v => v.status === filterStatus);

  const getStatusBadge = (status: VentureStatus) => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-950/80 text-emerald-400 border-emerald-700/50';
      case 'In Development':
        return 'bg-amber-950/80 text-amber-300 border-amber-700/50';
      case 'Coming Soon':
        return 'bg-zinc-800/80 text-zinc-300 border-zinc-600/50';
    }
  };

  return (
    <section id="ventures-section" className="relative py-28 bg-dynasty-950 border-t border-zinc-800 overflow-hidden">
      {/* Subtle architectural background */}
      <div className="absolute inset-0 architectural-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Parent Dynasty Header Hierarchy */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4">
            <Layers className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Parent Enterprise Hierarchy</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#F5F5F7] mb-4">
            ONE DYNASTY. MULTIPLE VENTURES.
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-2xl mx-auto leading-relaxed">
            {settings.brandName} acts as the overarching parent group and sovereign holding identity, providing collective governance, capital allocation, and strategic direction to independent commercial brands.
          </p>

          {/* Visual Parent Entity Indicator Card */}
          <div className="mt-8 mx-auto inline-flex items-center space-x-4 px-6 py-3 rounded-sm bg-dynasty-900/90 border border-dynasty-gold/40 shadow-[0_0_30px_rgba(197,168,128,0.15)]">
            <div className="w-6 h-6 rounded bg-dynasty-950 border border-dynasty-gold/50 flex items-center justify-center p-1">
              <img src="/assets/favicon.svg" alt="Dynasty" className="w-full h-full object-contain" />
            </div>
            <div className="text-left">
              <span className="font-display font-bold text-xs uppercase tracking-[0.25em] text-white block">
                {settings.brandName}
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-dynasty-gold block">
                Parent Group & Holding Architecture
              </span>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-zinc-800/80 mb-10">
          <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
            <Filter className="w-3.5 h-3.5 text-dynasty-gold" />
            <span className="uppercase tracking-wider">Venture Status Filter:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['ALL', 'Active', 'In Development', 'Coming Soon'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                  filterStatus === status
                    ? 'bg-dynasty-gold text-dynasty-950 font-bold shadow-md'
                    : 'bg-dynasty-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Ventures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVentures.map((venture, idx) => (
            <motion.div
              key={venture.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.7 }}
              className="group relative rounded-sm bg-dynasty-900/60 border border-zinc-800/80 hover:border-dynasty-gold/50 transition-all duration-500 overflow-hidden flex flex-col justify-between backdrop-blur-sm shadow-xl"
            >
              {/* Card Top Image / Visual Preview */}
              <div className="relative aspect-video w-full overflow-hidden bg-dynasty-950 border-b border-zinc-800">
                <img
                  src={venture.previewImage || '/assets/images/triaqoon-hq-panoramic.jpg'}
                  alt={venture.name}
                  className="w-full h-full object-cover filter contrast-110 opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dynasty-950 via-dynasty-950/40 to-transparent" />

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded border tracking-wider font-semibold backdrop-blur-md ${getStatusBadge(venture.status)}`}>
                    {venture.status}
                  </span>
                </div>

                {/* Brand Name & Tagline Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-dynasty-gold block">
                    {venture.category}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl uppercase tracking-wider text-white group-hover:text-gold-gradient transition-all">
                    {venture.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed mb-6">
                    {venture.shortDescription}
                  </p>

                  {/* Confirmed Services / Focus Offerings */}
                  <div className="mb-6">
                    <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-zinc-500 block mb-2">
                      Core Offerings & Scope:
                    </span>
                    <ul className="space-y-1.5">
                      {venture.services.slice(0, 3).map((service, sIdx) => (
                        <li key={sIdx} className="text-xs text-zinc-400 flex items-center space-x-2">
                          <span className="w-1 h-1 rounded-full bg-dynasty-gold" />
                          <span className="truncate">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <Link
                    to={`/ventures/${venture.slug}`}
                    className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-dynasty-gold-light hover:text-white transition-colors"
                  >
                    <span>Explore Brand</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>

                  {venture.websiteUrl && (
                    <a
                      href={venture.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded text-zinc-500 hover:text-dynasty-gold transition-colors"
                      title="External Portal"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Ventures Link */}
        <div className="mt-16 text-center">
          <Link
            to="/ventures"
            className="inline-flex items-center space-x-3 px-6 py-3 rounded-sm bg-dynasty-900 border border-zinc-700/80 hover:border-dynasty-gold text-xs uppercase tracking-[0.2em] font-mono text-zinc-200 hover:text-white transition-all"
          >
            <span>View Full Dynasty Venture Portfolio & Directory</span>
            <ArrowUpRight className="w-4 h-4 text-dynasty-gold" />
          </Link>
        </div>
      </div>
    </section>
  );
};

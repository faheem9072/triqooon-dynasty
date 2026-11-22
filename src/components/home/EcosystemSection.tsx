import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles, Filter, ExternalLink, ChevronRight, Code2, ShoppingBag, Box, Terminal, Globe2, Cpu } from 'lucide-react';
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
        return 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40';
      case 'In Development':
        return 'bg-amber-950/80 text-amber-300 border-amber-500/40';
      case 'Coming Soon':
        return 'bg-purple-950/80 text-purple-300 border-purple-500/40';
    }
  };

  // Distinct product badges for each venture
  const getProductDesign = (slug: string) => {
    switch (slug) {
      case 'kore':
        return {
          icon: Code2,
          gradient: 'from-blue-600/30 via-indigo-600/20 to-purple-600/10',
          accent: 'text-cyan-400',
          border: 'border-cyan-500/30',
          badgeText: 'Digital Architecture Platform',
          metric: 'Enterprise High-Scale Systems',
        };
      case 'wooobey':
        return {
          icon: Box,
          gradient: 'from-amber-600/30 via-orange-600/20 to-yellow-600/10',
          accent: 'text-amber-400',
          border: 'border-amber-500/30',
          badgeText: 'Commercial Brand Engine',
          metric: 'Proprietary Incubator Vector',
        };
      case 'trendooox':
        return {
          icon: ShoppingBag,
          gradient: 'from-purple-600/30 via-pink-600/20 to-rose-600/10',
          accent: 'text-rose-400',
          border: 'border-rose-500/30',
          badgeText: 'Curated Consumer Gadgets',
          metric: 'Global High-Velocity Retail',
        };
      default:
        return {
          icon: Cpu,
          gradient: 'from-zinc-700/30 via-zinc-800/20 to-zinc-900/10',
          accent: 'text-dynasty-gold',
          border: 'border-dynasty-gold/30',
          badgeText: 'Dynasty Venture',
          metric: 'Autonomous Product Unit',
        };
    }
  };

  return (
    <section id="ventures-section" className="relative py-28 bg-dynasty-950 border-t border-white/10 overflow-hidden">
      {/* Radiant Color Blobs for Glassmorphism floating effect */}
      <div className="absolute top-1/3 left-10 w-[550px] h-[550px] ambient-glow-purple blur-[120px] pointer-events-none opacity-40" />
      <div className="absolute bottom-1/4 right-10 w-[600px] h-[600px] ambient-glow-blue blur-[130px] pointer-events-none opacity-40" />
      <div className="absolute inset-0 architectural-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Parent Dynasty Header Hierarchy */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-card text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4">
            <Layers className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Parent Enterprise Hierarchy</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#F5F5F7] mb-4">
            ONE DYNASTY. MULTIPLE VENTURES.
          </h2>

          <p className="text-sm sm:text-base text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed">
            {settings.brandName} acts as the overarching parent group and sovereign holding identity, providing collective governance, capital allocation, and strategic direction to our independent product brands.
          </p>

          {/* Visual Parent Entity Indicator Card */}
          <div className="mt-8 mx-auto inline-flex items-center space-x-4 px-6 py-3 rounded-sm glass-card border-dynasty-gold/40 shadow-[0_0_30px_rgba(197,168,128,0.15)]">
            <div className="w-7 h-7 rounded bg-dynasty-900 border border-dynasty-gold/50 flex items-center justify-center p-1">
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
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 mb-10">
          <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
            <Filter className="w-3.5 h-3.5 text-dynasty-gold" />
            <span className="uppercase tracking-wider">Product Status Filter:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['ALL', 'Active', 'In Development', 'Coming Soon'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilterStatus(status)}
                className={`px-3.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                  filterStatus === status
                    ? 'bg-dynasty-gold text-dynasty-950 font-bold shadow-md'
                    : 'glass-card text-zinc-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Ventures Grid: Sleek Glassmorphic Product Panels (No HQ Photos) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVentures.map((venture, idx) => {
            const design = getProductDesign(venture.slug);
            const Icon = design.icon;

            return (
              <motion.div
                key={venture.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12, duration: 0.7 }}
                className="group relative rounded-xl glass-card glass-card-hover p-7 flex flex-col justify-between overflow-hidden"
              >
                {/* Background Ambient Product Flare */}
                <div className={`absolute top-0 right-0 w-56 h-56 bg-gradient-to-br ${design.gradient} rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none`} />

                <div>
                  {/* Top Product Header */}
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl glass-pill flex items-center justify-center ${design.accent} border ${design.border} shadow-lg`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 block">
                          Product Unit
                        </span>
                        <h3 className="font-display font-extrabold text-2xl uppercase tracking-wider text-white group-hover:text-gold-gradient transition-all">
                          {venture.name}
                        </h3>
                      </div>
                    </div>

                    <span className={`text-[10px] uppercase font-mono px-3 py-1 rounded-full border tracking-wider font-semibold shadow-sm ${getStatusBadge(venture.status)}`}>
                      {venture.status}
                    </span>
                  </div>

                  {/* Category Pill & Metrics Tag */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-md glass-pill text-[11px] font-mono text-dynasty-gold-light">
                      {venture.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-md glass-pill text-[11px] font-mono text-zinc-300">
                      {design.badgeText}
                    </span>
                  </div>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-6">
                    {venture.shortDescription}
                  </p>

                  {/* Confirmed Services & Scope */}
                  <div className="mb-6 p-4 rounded-lg bg-black/20 border border-white/5">
                    <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-zinc-400 block mb-2.5">
                      Core Offerings & Deliverables:
                    </span>
                    <ul className="space-y-2">
                      {venture.services.slice(0, 3).map((service, sIdx) => (
                        <li key={sIdx} className="text-xs text-zinc-300 flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-dynasty-gold" />
                          <span className="truncate">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Bottom Link */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    to={`/ventures/${venture.slug}`}
                    className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.18em] text-dynasty-gold-light hover:text-white transition-colors"
                  >
                    <span>View Product Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>

                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    TRIAQOOON PRODUCT
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Ventures Link */}
        <div className="mt-16 text-center">
          <Link
            to="/ventures"
            className="inline-flex items-center space-x-3 px-8 py-3.5 rounded-sm glass-card hover:border-dynasty-gold text-xs uppercase tracking-[0.2em] font-mono text-zinc-200 hover:text-white transition-all shadow-xl"
          >
            <span>View Full Dynasty Venture Matrix</span>
            <ArrowUpRight className="w-4 h-4 text-dynasty-gold" />
          </Link>
        </div>
      </div>
    </section>
  );
};

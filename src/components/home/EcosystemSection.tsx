import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Filter, ChevronRight, Code2, Sparkles, Monitor, Cpu, Zap, ExternalLink } from 'lucide-react';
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

  // Distinct glassmorphic product icons & glow styling (no HQ photos)
  const getProductDesign = (slug: string) => {
    switch (slug) {
      case 'kore':
        return {
          icon: Code2,
          gradient: 'from-blue-600/30 via-indigo-600/20 to-purple-600/10',
          accent: 'text-cyan-400',
          border: 'border-cyan-500/30',
          badgeText: 'KORE • Digital Division',
        };
      case 'wooobey':
        return {
          icon: Sparkles,
          gradient: 'from-amber-600/30 via-orange-600/20 to-yellow-600/10',
          accent: 'text-amber-400',
          border: 'border-amber-500/30',
          badgeText: 'WOOOBEY • Educational Toys',
        };
      case 'trendooox':
        return {
          icon: Monitor,
          gradient: 'from-purple-600/30 via-pink-600/20 to-rose-600/10',
          accent: 'text-rose-400',
          border: 'border-rose-500/30',
          badgeText: 'TRENDOOOX • Smart Displays',
        };
      case 'findo':
        return {
          icon: Zap,
          gradient: 'from-emerald-600/30 via-teal-600/20 to-cyan-600/10',
          accent: 'text-emerald-400',
          border: 'border-emerald-500/30',
          badgeText: 'FINDO • Electronics',
        };
      default:
        return {
          icon: Cpu,
          gradient: 'from-zinc-700/30 via-zinc-800/20 to-zinc-900/10',
          accent: 'text-dynasty-gold',
          border: 'border-dynasty-gold/30',
          badgeText: 'Dynasty Division',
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
            <span>Separate Business Divisions</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#F5F5F7] mb-4">
            OUR BUSINESSES
          </h2>

          <p className="text-sm sm:text-base text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed">
            {settings.businessesIntro}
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
                {settings.primaryStatement}
              </span>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 mb-10">
          <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
            <Filter className="w-3.5 h-3.5 text-dynasty-gold" />
            <span className="uppercase tracking-wider">Division Status Filter:</span>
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

        {/* Ventures Grid: Sleek Glassmorphic Product Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                  <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-white/10">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl glass-pill flex items-center justify-center flex-shrink-0 ${design.accent} border ${design.border} shadow-lg`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 block">
                          Division 0{idx + 1}
                        </span>
                        <h3 className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-wider text-white group-hover:text-gold-gradient transition-all">
                          {venture.name}
                        </h3>
                      </div>
                    </div>

                    <span className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded-full border tracking-wider font-semibold shadow-sm whitespace-nowrap ${getStatusBadge(venture.status)}`}>
                      {venture.status}
                    </span>
                  </div>

                  {/* Category Pill & Division Tag */}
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
                      Key Offerings:
                    </span>
                    <ul className="space-y-2">
                      {venture.services.slice(0, 3).map((service, sIdx) => (
                        <li key={sIdx} className="text-xs text-zinc-300 flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-dynasty-gold flex-shrink-0" />
                          <span className="truncate">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Bottom Link */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <Link
                    to={`/ventures/${venture.slug}`}
                    className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.18em] text-dynasty-gold-light hover:text-white transition-colors"
                  >
                    <span>Explore Division</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>

                  {venture.websiteUrl ? (
                    <a
                      href={venture.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <span>{venture.websiteUrl.replace(/^https?:\/\//, '')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                      TRIQOOON
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Section Outro Note & View All Link */}
        <div className="mt-14 text-center space-y-6">
          <p className="text-sm text-zinc-400 font-light italic">
            {settings.businessesOutro}
          </p>
          <div>
            <Link
              to="/ventures"
              className="inline-flex items-center space-x-3 px-8 py-3.5 rounded-sm glass-card hover:border-dynasty-gold text-xs uppercase tracking-[0.2em] font-mono text-zinc-200 hover:text-white transition-all shadow-xl"
            >
              <span>View All Business Divisions</span>
              <ArrowUpRight className="w-4 h-4 text-dynasty-gold" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

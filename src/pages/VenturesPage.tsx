import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Search, ArrowUpRight, Plus, Code2, Sparkles, Monitor, Cpu, Zap, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../context/DynastyContext';
import { VentureStatus } from '../types';

export const VenturesPage: React.FC = () => {
  const { ventures, settings } = useDynasty();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const filteredVentures = ventures.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'ALL' || v.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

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
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Header */}
      <section className="relative py-20 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 architectural-grid opacity-25 pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] ambient-glow-purple blur-[140px] pointer-events-none opacity-35" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-card text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-6">
            <Layers className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Multi-Venture Product Matrix</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F5F5F7] mb-6">
            OUR BUSINESSES
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed">
            {settings.businessesIntro}
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              to="/admin"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-sm glass-card border-dynasty-gold/30 hover:border-dynasty-gold text-xs font-mono uppercase tracking-wider text-dynasty-gold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add / Manage Ventures (Admin)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-xl glass-card mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products by keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-dynasty-gold transition-colors"
            />
          </div>

          {/* Status Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase text-zinc-400 mr-2">Status:</span>
            {['ALL', 'Active', 'In Development', 'Coming Soon'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`px-3.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                  selectedStatus === status
                    ? 'bg-dynasty-gold text-dynasty-950 font-bold shadow'
                    : 'glass-card text-zinc-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Ventures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredVentures.map((venture, idx) => {
            const design = getProductDesign(venture.slug);
            const Icon = design.icon;

            return (
              <motion.div
                key={venture.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative rounded-xl glass-card glass-card-hover p-7 flex flex-col justify-between overflow-hidden shadow-2xl"
              >
                <div className={`absolute top-0 right-0 w-56 h-56 bg-gradient-to-br ${design.gradient} rounded-full blur-3xl opacity-40 pointer-events-none`} />

                <div>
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

                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-md glass-pill text-[11px] font-mono text-dynasty-gold-light">
                      {venture.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-md glass-pill text-[11px] font-mono text-zinc-300">
                      {design.badgeText}
                    </span>
                  </div>

                  <h4 className="text-xs font-mono text-zinc-300 mb-3">
                    {venture.tagline}
                  </h4>

                  <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-6">
                    {venture.shortDescription}
                  </p>

                  <div className="mb-6 p-4 rounded-lg bg-black/20 border border-white/5">
                    <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-zinc-400 block mb-2.5">
                      Scope & Offerings:
                    </span>
                    <ul className="space-y-1.5">
                      {venture.services.slice(0, 3).map((service, sIdx) => (
                        <li key={sIdx} className="text-xs text-zinc-300 flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-dynasty-gold" />
                          <span className="truncate">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <Link
                    to={`/ventures/${venture.slug}`}
                    className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-dynasty-gold-light hover:text-white transition-colors"
                  >
                    <span>Full Product Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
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
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">
                      TRIQOOON BRAND
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

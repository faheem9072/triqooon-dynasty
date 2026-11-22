import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Search, Filter, ArrowUpRight, Plus, ExternalLink, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../context/DynastyContext';
import { VentureStatus } from '../types';

export const VenturesPage: React.FC = () => {
  const { ventures, settings } = useDynasty();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Categories list
  const categories = ['ALL', ...Array.from(new Set(ventures.map(v => v.category)))];

  const filteredVentures = ventures.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'ALL' || v.status === selectedStatus;
    const matchesCategory = selectedCategory === 'ALL' || v.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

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
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Header */}
      <section className="relative py-20 overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 architectural-grid opacity-25 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-6">
            <Layers className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Multi-Venture Portfolio Matrix</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F5F5F7] mb-6">
            OUR VENTURES & BRANDS
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed">
            Independent commercial brands founded, nurtured, and operated under the {settings.brandName} umbrella.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              to="/admin"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-sm bg-dynasty-900 border border-dynasty-gold/30 hover:border-dynasty-gold text-xs font-mono uppercase tracking-wider text-dynasty-gold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add / Manage Ventures (Admin)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-sm bg-dynasty-900/60 border border-zinc-800 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search ventures by name or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-dynasty-gold transition-colors"
            />
          </div>

          {/* Status Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase text-zinc-500 mr-2">Status:</span>
            {['ALL', 'Active', 'In Development', 'Coming Soon'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`px-3 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                  selectedStatus === status
                    ? 'bg-dynasty-gold text-dynasty-950 font-bold shadow'
                    : 'bg-dynasty-950 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Ventures Grid */}
        {filteredVentures.length === 0 ? (
          <div className="text-center py-24 border border-zinc-800/80 rounded-sm bg-dynasty-900/30">
            <p className="text-zinc-400 font-mono text-sm">No ventures found matching your criteria.</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedStatus('ALL'); setSelectedCategory('ALL'); }}
              className="mt-4 px-4 py-2 bg-zinc-800 text-xs font-mono uppercase text-zinc-200 rounded-sm hover:bg-zinc-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVentures.map((venture, idx) => (
              <motion.div
                key={venture.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative rounded-sm bg-dynasty-900/50 border border-zinc-800/80 hover:border-dynasty-gold/50 transition-all duration-500 overflow-hidden flex flex-col justify-between backdrop-blur-sm shadow-xl"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-dynasty-950 border-b border-zinc-800">
                  <img
                    src={venture.previewImage || '/assets/images/triaqoon-hq-panoramic.jpg'}
                    alt={venture.name}
                    className="w-full h-full object-cover filter contrast-110 opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dynasty-950 via-dynasty-950/40 to-transparent" />

                  <div className="absolute top-4 right-4">
                    <span className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded border tracking-wider font-semibold backdrop-blur-md ${getStatusBadge(venture.status)}`}>
                      {venture.status}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-dynasty-gold block">
                      {venture.category}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl uppercase tracking-wider text-white group-hover:text-gold-gradient transition-all">
                      {venture.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-mono text-dynasty-gold-light mb-3">
                      {venture.tagline}
                    </h4>

                    <p className="text-xs text-zinc-300 font-light leading-relaxed mb-6">
                      {venture.shortDescription}
                    </p>

                    <div className="mb-6">
                      <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-zinc-500 block mb-2">
                        Core Competencies:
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

                  <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                    <Link
                      to={`/ventures/${venture.slug}`}
                      className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-dynasty-gold-light hover:text-white transition-colors"
                    >
                      <span>Full Venture Dossier</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    {venture.websiteUrl && (
                      <a
                        href={venture.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded text-zinc-500 hover:text-dynasty-gold transition-colors"
                        title="External Website"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

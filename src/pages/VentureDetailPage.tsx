import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Shield, Code2, Sparkles, Monitor, Cpu, Zap, ExternalLink, ArrowUpRight } from 'lucide-react';
import { useDynasty } from '../context/DynastyContext';
import { VentureStatus } from '../types';

export const VentureDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { ventures, settings } = useDynasty();

  const venture = ventures.find(v => v.slug === slug || v.id === slug);

  if (!venture) {
    return (
      <div className="pt-40 pb-20 min-h-screen bg-dynasty-950 flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-display font-bold text-3xl uppercase text-white mb-4">Product Not Found</h1>
        <p className="text-zinc-400 text-sm mb-6">The requested product record does not exist or has been modified.</p>
        <Link
          to="/ventures"
          className="px-6 py-3 bg-dynasty-gold text-dynasty-950 text-xs font-mono uppercase tracking-widest font-semibold rounded-sm"
        >
          Return to Ventures Matrix
        </Link>
      </div>
    );
  }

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

  const getProductDesign = (vSlug: string) => {
    switch (vSlug) {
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

  const design = getProductDesign(venture.slug);
  const Icon = design.icon;

  return (
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Top Breadcrumb Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <Link
            to="/ventures"
            className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-dynasty-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Products</span>
          </Link>

          <span className="text-[10px] font-mono uppercase text-zinc-400">
            {settings.brandName} • Product Dossier
          </span>
        </div>
      </div>

      {/* Hero Showcase for the Venture: Sleek Glassmorphic Product Showcase (No HQ Photos) */}
      <section className="relative py-16 overflow-hidden border-b border-white/10">
        <div className={`absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-gradient-to-br ${design.gradient} rounded-full blur-[140px] pointer-events-none opacity-40`} />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className={`w-12 h-12 rounded-xl glass-pill flex items-center justify-center ${design.accent} border ${design.border} shadow-lg mr-2`}>
              <Icon className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold glass-card px-3 py-1 rounded-full border border-dynasty-gold/30">
              {venture.category}
            </span>
            <span className={`text-[11px] font-mono uppercase px-3 py-1 rounded-full border ${getStatusBadge(venture.status)}`}>
              Status: {venture.status}
            </span>
            {venture.foundedYear && (
              <span className="text-[11px] font-mono uppercase text-zinc-300 glass-card px-3 py-1 rounded-full">
                Inception: {venture.foundedYear}
              </span>
            )}
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tight text-white mb-4">
            {venture.name}
          </h1>

          <p className="text-lg sm:text-xl text-dynasty-gold-light font-light max-w-3xl leading-relaxed">
            {venture.tagline}
          </p>

          {venture.websiteUrl && (
            <div className="mt-8">
              <a
                href={venture.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-dynasty-gold-light via-dynasty-gold to-dynasty-gold-dark text-dynasty-950 font-semibold text-xs font-mono uppercase tracking-wider rounded-sm hover:brightness-110 transition-all shadow-lg"
              >
                <span>Visit {venture.websiteUrl.replace(/^https?:\/\//, '')}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Venture Deep Dive Details */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block mb-2">
                Executive Overview
              </span>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wide text-white mb-4">
                About The Venture
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed mb-4">
                {venture.fullDescription}
              </p>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                Operating within the {settings.brandName} group, {venture.name} benefits from shared high-level governance while maintaining independent commercial agility and product execution.
              </p>
            </div>

            {/* Core Offerings & Services */}
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block mb-2">
                Scope & Capabilities
              </span>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wide text-white mb-6">
                Confirmed Services & Offerings
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {venture.services.map((srv, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-5 rounded-xl glass-card flex items-start space-x-3.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-dynasty-gold flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-zinc-200 font-light leading-snug">
                      {srv}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Highlights */}
            {venture.highlights && venture.highlights.length > 0 && (
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block mb-2">
                  Differentiators
                </span>
                <h2 className="font-display font-bold text-2xl uppercase tracking-wide text-white mb-6">
                  Strategic Highlights
                </h2>
                <div className="p-6 rounded-xl glass-card space-y-3">
                  {venture.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-center space-x-3 text-xs sm:text-sm text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-dynasty-gold" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: Group Alignment & Status (No contact form) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Parent Dynasty Synergy Box */}
            <div className="p-7 rounded-xl glass-card space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-dynasty-gold uppercase tracking-wider">
                <Shield className="w-4 h-4" />
                <span>Parent Holding Synergy</span>
              </div>
              <h3 className="font-display font-bold text-lg uppercase text-white">
                Backed by {settings.brandName}
              </h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                As a dedicated division under {settings.brandName}, {venture.name} operates with unified quality standards, transparent business practices, and dedicated customer support.
              </p>
              <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-zinc-400">
                Governance: Central Group Standards
              </div>
            </div>

            {/* Next Product Navigation */}
            <div className="p-7 rounded-xl glass-card space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-dynasty-gold block">
                Dynasty Network
              </span>
              <h3 className="font-display font-bold text-lg uppercase text-white">
                Explore More Ventures
              </h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Discover the interconnected ecosystem of technology, commerce, and digital services shaping the future of {settings.brandName}.
              </p>
              <Link
                to="/ventures"
                className="w-full inline-flex items-center justify-center space-x-2 py-3.5 bg-gradient-to-r from-dynasty-gold-light via-dynasty-gold to-dynasty-gold-dark text-dynasty-950 font-semibold text-xs uppercase tracking-widest rounded-sm hover:brightness-110 transition-all shadow-lg"
              >
                <span>View All Products</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

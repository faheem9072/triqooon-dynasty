import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, CheckCircle2, Shield, Layers, Building2, Send, ArrowRight } from 'lucide-react';
import { useDynasty } from '../context/DynastyContext';
import { VentureStatus } from '../types';

export const VentureDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { ventures, settings } = useDynasty();

  const venture = ventures.find(v => v.slug === slug || v.id === slug);

  if (!venture) {
    return (
      <div className="pt-40 pb-20 min-h-screen bg-dynasty-950 flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-display font-bold text-3xl uppercase text-white mb-4">Venture Not Found</h1>
        <p className="text-zinc-400 text-sm mb-6">The requested venture record does not exist or has been modified.</p>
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
        return 'bg-emerald-950/80 text-emerald-400 border-emerald-700/50';
      case 'In Development':
        return 'bg-amber-950/80 text-amber-300 border-amber-700/50';
      case 'Coming Soon':
        return 'bg-zinc-800/80 text-zinc-300 border-zinc-600/50';
    }
  };

  return (
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Top Breadcrumb Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <Link
            to="/ventures"
            className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-dynasty-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Ventures</span>
          </Link>

          <span className="text-[10px] font-mono uppercase text-zinc-500">
            {settings.brandName} • Autonomous Brand Dossier
          </span>
        </div>
      </div>

      {/* Hero Showcase for the Venture */}
      <section className="relative py-16 overflow-hidden border-b border-zinc-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 filter blur-xs contrast-125"
          style={{ backgroundImage: `url('${venture.previewImage || '/assets/images/triaqoon-hq-panoramic.jpg'}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dynasty-950 via-dynasty-950/90 to-dynasty-950" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold bg-dynasty-900/90 px-3 py-1 rounded-sm border border-dynasty-gold/30">
              {venture.category}
            </span>
            <span className={`text-[11px] font-mono uppercase px-3 py-1 rounded-sm border ${getStatusBadge(venture.status)}`}>
              Status: {venture.status}
            </span>
            {venture.foundedYear && (
              <span className="text-[11px] font-mono uppercase text-zinc-400 bg-dynasty-900/90 px-3 py-1 rounded-sm border border-zinc-800">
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
                className="inline-flex items-center space-x-2 px-6 py-3 bg-dynasty-900 border border-dynasty-gold/40 text-xs font-mono uppercase tracking-wider text-dynasty-gold hover:text-white hover:border-dynasty-gold rounded-sm transition-all shadow-md"
              >
                <span>Visit Live Platform ({venture.websiteUrl})</span>
                <ExternalLink className="w-3.5 h-3.5" />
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
                Operating within the {settings.brandName} group, {venture.name} benefits from shared high-level governance while maintaining independent commercial agility and customer-first execution.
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
                    className="p-4 rounded-sm bg-dynasty-900/60 border border-zinc-800 flex items-start space-x-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-dynasty-gold flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-zinc-200 font-light leading-snug">
                      {srv}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Operational Highlights */}
            {venture.highlights && venture.highlights.length > 0 && (
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block mb-2">
                  Differentiators
                </span>
                <h2 className="font-display font-bold text-2xl uppercase tracking-wide text-white mb-6">
                  Strategic Highlights
                </h2>
                <div className="p-6 rounded-sm bg-dynasty-900/40 border border-zinc-800 space-y-3">
                  {venture.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-center space-x-3 text-xs text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-dynasty-gold" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: Group Alignment & Contact */}
          <div className="lg:col-span-4 space-y-8">
            {/* Parent Dynasty Synergy Box */}
            <div className="p-6 rounded-sm bg-dynasty-900/80 border border-zinc-800 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-dynasty-gold uppercase tracking-wider">
                <Shield className="w-4 h-4" />
                <span>Parent Holding Synergy</span>
              </div>
              <h3 className="font-display font-bold text-lg uppercase text-white">
                Backed by TRIAQOON DYNASTY
              </h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                As a pillar brand under {settings.brandName}, {venture.name} operates with direct strategic support from founders Rahmatullah, Faheem, and Refnise.
              </p>
              <div className="pt-3 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-500">
                Governance: Tri-Founder Compact
              </div>
            </div>

            {/* Inquire about this venture */}
            <div className="p-6 rounded-sm bg-dynasty-900/60 border border-dynasty-gold/30 space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-dynasty-gold block">
                Direct Collaboration
              </span>
              <h3 className="font-display font-bold text-lg uppercase text-white">
                Engage With {venture.name}
              </h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Whether exploring strategic partnerships, enterprise services, or supplier channels with {venture.name}, connect with our executive team.
              </p>
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center space-x-2 py-3 bg-dynasty-gold text-dynasty-950 font-semibold text-xs uppercase tracking-widest rounded-sm hover:brightness-110 transition-all"
              >
                <span>Initiate Inquiry</span>
                <Send className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

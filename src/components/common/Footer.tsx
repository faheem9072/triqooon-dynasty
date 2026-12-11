import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useDynasty } from '../../context/DynastyContext';

export const Footer: React.FC = () => {
  const { settings, ventures } = useDynasty();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Founders', path: '/founders' },
    { label: 'Our Vision', path: '/vision' },
    { label: 'Businesses', path: '/ventures' },
    { label: 'Our Approach', path: '/approach' },
  ];

  return (
    <footer className="relative bg-dynasty-950/90 backdrop-blur-xl border-t border-white/10 pt-20 pb-12 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-gradient-to-b from-dynasty-gold/5 via-purple-900/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <Link to="/" className="flex items-center space-x-3.5 group w-fit">
              <div className="w-10 h-10 rounded-sm bg-dynasty-900/80 border border-dynasty-gold/30 flex items-center justify-center p-1.5 transition-all duration-300 group-hover:border-dynasty-gold">
                <img
                  src="/assets/favicon.svg"
                  alt="Triqooon Dynasty"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display font-bold text-xl tracking-[0.25em] text-[#F5F5F7] block">
                  {settings.brandName}
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-dynasty-gold font-medium block">
                  {settings.primaryStatement}
                </span>
              </div>
            </Link>

            <p className="text-sm text-zinc-400 font-light leading-relaxed max-w-sm">
              {settings.shortIntro}
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-card text-zinc-300 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="tracking-wide font-mono text-[11px]">{settings.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-dynasty-gold font-semibold font-mono">
              Navigation
            </span>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-zinc-400 hover:text-white transition-colors duration-200 flex items-center space-x-1 group"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Current Divisions */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-dynasty-gold font-semibold font-mono">
              Our Businesses
            </span>
            <div className="space-y-3">
              {ventures.map((venture) => (
                <Link
                  key={venture.id}
                  to={`/ventures/${venture.slug}`}
                  className="p-3 rounded-sm glass-card hover:border-dynasty-gold/40 transition-all flex items-center justify-between group"
                >
                  <div>
                    <span className="text-xs font-semibold tracking-wider text-zinc-200 group-hover:text-dynasty-gold-light transition-colors block">
                      {venture.name}
                    </span>
                    <span className="text-[10px] text-zinc-400 block truncate max-w-[200px]">
                      {venture.category}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-[9px] px-2 py-0.5 rounded uppercase tracking-wider font-mono ${
                      venture.status === 'Active'
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                        : venture.status === 'In Development'
                        ? 'bg-amber-950/80 text-amber-300 border border-amber-800/40'
                        : 'bg-zinc-800/80 text-zinc-400 border border-zinc-700/40'
                    }`}>
                      {venture.status}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-dynasty-gold transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div>
            <span>&copy; 2026 Triqooon Dynasty. All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-4 font-mono text-[11px]">
            <Link
              to="/privacy-policy"
              className="text-zinc-400 hover:text-dynasty-gold transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-zinc-700">|</span>
            <Link
              to="/terms-and-conditions"
              className="text-zinc-400 hover:text-dynasty-gold transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span className="text-zinc-700">|</span>
            <Link
              to="/admin"
              className="text-zinc-500 hover:text-dynasty-gold uppercase"
            >
              Console
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

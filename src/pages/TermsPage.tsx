import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';
import { useDynasty } from '../context/DynastyContext';

export const TermsPage: React.FC = () => {
  const { settings } = useDynasty();

  return (
    <div className="pt-32 pb-20 bg-dynasty-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-dynasty-gold mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="p-8 sm:p-12 rounded-2xl glass-card space-y-8">
          <div className="border-b border-white/10 pb-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-pill text-[10px] font-mono uppercase tracking-[0.25em] text-dynasty-gold mb-4">
              <Shield className="w-3.5 h-3.5" />
              <span>Legal Documentation</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl uppercase text-white">
              Terms & Conditions
            </h1>
            <p className="text-xs font-mono text-zinc-400 mt-2">
              {settings.brandName} • Effective Year: 2026
            </p>
          </div>

          <div className="space-y-6 text-sm text-zinc-300 font-light leading-relaxed">
            <div>
              <h2 className="font-display font-semibold text-lg text-white mb-2">1. Acceptance of Terms</h2>
              <p>
                By accessing the website of {settings.brandName}, you agree to be bound by these Terms & Conditions and all applicable laws governing our multi-business divisions.
              </p>
            </div>

            <div>
              <h2 className="font-display font-semibold text-lg text-white mb-2">2. Business Divisions & Services</h2>
              <p>
                {settings.brandName} operates separate business divisions including Web Design & Development (KORE), Wooobey for Kids, and Smart Display Products (TRENDOOOX). Individual product warranties, delivery schedules, and service agreements are governed by specific terms provided at the point of engagement or sale.
              </p>
            </div>

            <div>
              <h2 className="font-display font-semibold text-lg text-white mb-2">3. Intellectual Property</h2>
              <p>
                All brand names, trademarks, visual designs, and content presented on this platform are the intellectual property of {settings.brandName} and its respective divisions.
              </p>
            </div>

            <div>
              <h2 className="font-display font-semibold text-lg text-white mb-2">4. Support & Office Hours</h2>
              <p>
                Our group provides before and after sale support during official working hours: {settings.workingHours}. Registered office: {settings.contactAddress}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

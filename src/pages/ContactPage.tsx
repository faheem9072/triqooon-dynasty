import React from 'react';
import { ContactSection } from '../components/home/ContactSection';
import { Shield } from 'lucide-react';
import { useDynasty } from '../context/DynastyContext';

export const ContactPage: React.FC = () => {
  const { settings } = useDynasty();

  return (
    <div className="pt-28 pb-10 bg-dynasty-950 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 text-center">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4">
          <Shield className="w-3.5 h-3.5 text-dynasty-gold" />
          <span>Executive Transmissions</span>
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl uppercase text-white tracking-tight">
          CONNECT WITH THE DYNASTY
        </h1>
        <p className="text-sm text-zinc-400 font-light mt-3 max-w-xl mx-auto">
          {settings.primaryStatement} — All strategic inquiries and proposals receive direct evaluation by our three founders.
        </p>
      </div>

      <ContactSection />
    </div>
  );
};

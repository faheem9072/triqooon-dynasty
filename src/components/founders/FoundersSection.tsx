import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles, ChevronRight, Edit3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../../context/DynastyContext';
import { Founder } from '../../types';

export const FoundersSection: React.FC = () => {
  const { founders, settings } = useDynasty();
  const [selectedFounder, setSelectedFounder] = useState<Founder | null>(null);

  return (
    <section id="founders-section" className="relative py-28 bg-dynasty-950 overflow-hidden border-t border-zinc-900">
      {/* Decorative architectural background lines */}
      <div className="absolute inset-0 architectural-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-dynasty-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/25 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4"
          >
            <Sparkles className="w-3 h-3 text-dynasty-gold" />
            <span>The Triumvirate</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#F5F5F7] mb-5"
          >
            {settings.foundersHeadline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-zinc-400 font-light tracking-wide"
          >
            {settings.foundersStatement}
          </motion.p>
        </div>

        {/* 3 Founder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {founders.map((founder, idx) => (
            <motion.div
              key={founder.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              className="group relative rounded-sm bg-dynasty-900/50 border border-zinc-800/80 hover:border-dynasty-gold/50 transition-all duration-500 overflow-hidden flex flex-col justify-between p-8 backdrop-blur-sm hover:shadow-[0_15px_35px_rgba(0,0,0,0.6),0_0_25px_rgba(197,168,128,0.12)]"
            >
              {/* Top Accent Lines */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-dynasty-gold/0 to-transparent group-hover:via-dynasty-gold transition-all duration-500" />
              
              <div>
                {/* Founder Order & Roman Numeral */}
                <div className="flex items-center justify-between pb-6 border-b border-zinc-800/60 mb-6">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-dynasty-gold">
                    Pillar 0{founder.order || idx + 1}
                  </span>
                  <span className="font-display text-zinc-600 text-sm tracking-widest group-hover:text-dynasty-gold-light transition-colors">
                    {idx === 0 ? 'I' : idx === 1 ? 'II' : 'III'}
                  </span>
                </div>

                {/* Portrait Placeholder Card */}
                <div className="relative aspect-[4/5] w-full rounded-sm overflow-hidden bg-dynasty-950 border border-zinc-800/80 mb-6 group-hover:border-zinc-700 transition-colors">
                  <img
                    src={founder.image || '/assets/images/founder-placeholder.svg'}
                    alt={founder.name}
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle inner shadow and overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dynasty-950 via-transparent to-transparent opacity-80" />
                  
                  {/* Watermark name at portrait bottom */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-dynasty-gold/90 block">
                      Co-Founder
                    </span>
                    <span className="font-display font-bold text-xl uppercase tracking-wider text-white">
                      {founder.name}
                    </span>
                  </div>
                </div>

                {/* Role (Placeholder Editable) */}
                <div className="mb-4">
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-400 group-hover:text-dynasty-gold-light transition-colors block">
                    {founder.role}
                  </span>
                </div>

                {/* Short Biography (Placeholder Editable) */}
                <p className="text-xs text-zinc-400 font-light leading-relaxed mb-6 line-clamp-3">
                  {founder.bio}
                </p>

                {/* Core Philosophy */}
                <div className="p-3.5 rounded-sm bg-dynasty-950/70 border border-zinc-800/60 mb-6 relative">
                  <Quote className="w-3.5 h-3.5 text-dynasty-gold/40 mb-1" />
                  <p className="text-xs italic text-zinc-300 font-serif leading-relaxed">
                    "{founder.philosophy}"
                  </p>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedFounder(founder)}
                  className="inline-flex items-center space-x-1.5 text-xs font-medium tracking-wider text-dynasty-gold hover:text-dynasty-gold-light transition-colors"
                >
                  <span>Explore Story</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <Link
                  to="/admin"
                  title="Edit in Admin Console"
                  className="opacity-0 group-hover:opacity-60 hover:!opacity-100 p-1 text-zinc-500 hover:text-dynasty-gold transition-all"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Founders Link */}
        <div className="mt-16 text-center">
          <Link
            to="/founders"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] font-mono text-zinc-400 hover:text-dynasty-gold border-b border-zinc-700/60 hover:border-dynasty-gold pb-1 transition-all"
          >
            <span>Read Complete Executive Biographies & Stories</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Founder Story Modal */}
      {selectedFounder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-2xl bg-dynasty-900 border border-dynasty-gold/30 rounded-sm p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex justify-between items-start mb-6 pb-4 border-b border-zinc-800">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-dynasty-gold">
                  Founder Dossier
                </span>
                <h3 className="font-display font-bold text-2xl uppercase tracking-wider text-white mt-1">
                  {selectedFounder.name}
                </h3>
                <p className="text-xs text-zinc-400 font-mono tracking-wide mt-1">
                  {selectedFounder.role}
                </p>
              </div>
              <button
                onClick={() => setSelectedFounder(null)}
                className="text-zinc-500 hover:text-white p-2 rounded-sm border border-zinc-800"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 mb-2">
                  Biography & Executive Focus
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed font-light">
                  {selectedFounder.bio}
                </p>
              </div>

              <div className="p-4 bg-dynasty-950 border border-zinc-800 rounded-sm">
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-dynasty-gold mb-2">
                  Guiding Philosophy
                </h4>
                <p className="text-sm italic font-serif text-zinc-200">
                  "{selectedFounder.philosophy}"
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 mb-2">
                  Individual Narrative & Long-Term Vector
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed font-light">
                  {selectedFounder.story}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-800 flex justify-between items-center text-xs text-zinc-500">
              <span className="font-mono text-[10px] uppercase tracking-widest">
                TRIAQOON DYNASTY • THREE FOUNDERS. ONE DYNASTY.
              </span>
              <button
                onClick={() => setSelectedFounder(null)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-sm"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

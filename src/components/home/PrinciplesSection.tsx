import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { useDynasty } from '../../context/DynastyContext';

export const PrinciplesSection: React.FC = () => {
  const { principles, settings } = useDynasty();

  return (
    <section className="relative py-28 bg-dynasty-950 border-t border-white/10 overflow-hidden">
      {/* Radiant Color Glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] ambient-glow-blue blur-[140px] pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-card text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4">
            <Shield className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Foundational Creed</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#F5F5F7] mb-5">
            OUR PRINCIPLES
          </h2>

          <p className="text-sm sm:text-base text-zinc-300 font-light max-w-xl mx-auto leading-relaxed">
            {settings.philosophy} — The uncompromising core philosophies that dictate every investment, brand build, and operational decision across the Dynasty.
          </p>
        </div>

        {/* Editorial Principles Grid with Glassmorphic Floating Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {principles.map((principle, idx) => (
            <motion.div
              key={principle.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7 }}
              className="group p-8 rounded-xl glass-card glass-card-hover relative overflow-hidden flex flex-col justify-between"
            >
              {/* Giant background numeral watermark */}
              <div className="absolute top-2 right-4 font-display font-extrabold text-7xl text-white/5 group-hover:text-dynasty-gold/10 transition-colors pointer-events-none select-none">
                {principle.number}
              </div>

              <div className="relative z-10">
                <span className="font-mono text-xs text-dynasty-gold uppercase tracking-[0.25em] block mb-4">
                  Creed {principle.number}
                </span>

                <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white mb-4 group-hover:text-gold-gradient transition-all">
                  {principle.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  {principle.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                <span>TRIAQOOON GOVERNANCE</span>
                <span className="w-2 h-2 rounded-full bg-zinc-600 group-hover:bg-dynasty-gold transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

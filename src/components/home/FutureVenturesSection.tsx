import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Cpu, ShoppingBag, Sparkles, Zap, TrendingUp, Compass, ArrowUpRight } from 'lucide-react';
import { useDynasty } from '../../context/DynastyContext';

export const FutureVenturesSection: React.FC = () => {
  const { futureCategories } = useDynasty();

  // Helper to map icon names
  const getIcon = (name: string) => {
    switch (name) {
      case 'Cpu':
        return Cpu;
      case 'ShoppingBag':
        return ShoppingBag;
      case 'Globe':
        return Globe;
      case 'Sparkles':
        return Sparkles;
      case 'Zap':
        return Zap;
      case 'TrendingUp':
      default:
        return TrendingUp;
    }
  };

  return (
    <section className="relative py-28 bg-dynasty-950 border-t border-zinc-800 overflow-hidden">
      <div className="absolute inset-0 architectural-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4">
            <Compass className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Horizon Horizons</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#F5F5F7] mb-5">
            THE DYNASTY IS JUST GETTING STARTED.
          </h2>

          <div className="p-4 rounded-sm bg-dynasty-900/60 border border-zinc-800 max-w-xl mx-auto mb-4">
            <p className="font-display text-base sm:text-lg text-dynasty-gold-light italic">
              "We are not limited to one industry. We are driven by opportunities worth building."
            </p>
          </div>

          <p className="text-xs text-zinc-400 font-light max-w-lg mx-auto">
            *The sectors below outline potential expansion horizons and thesis areas under active evaluation, rather than active commercial claims.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {futureCategories.map((category, idx) => {
            const IconComponent = getIcon(category.iconName);
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group relative p-7 rounded-sm bg-dynasty-900/40 border border-zinc-800/80 hover:border-dynasty-gold/50 transition-all duration-400 flex flex-col justify-between hover:bg-dynasty-900/70"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-sm bg-dynasty-950 border border-zinc-800 flex items-center justify-center text-dynasty-gold group-hover:border-dynasty-gold transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500">
                      Sector 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white mb-2 group-hover:text-dynasty-gold-light transition-colors">
                    {category.name}
                  </h3>

                  <p className="text-xs text-zinc-400 font-light leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                <div>
                  <div className="pt-4 border-t border-zinc-800/80">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block mb-2">
                      Target Focus Vectors:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {category.focusAreas.map((area, aIdx) => (
                        <span
                          key={aIdx}
                          className="px-2 py-0.5 rounded-sm bg-dynasty-950 border border-zinc-800 text-[10px] text-zinc-300 font-mono"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

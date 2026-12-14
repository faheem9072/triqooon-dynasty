import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Target, Layers, TrendingUp, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../../context/DynastyContext';

export const VisionSection: React.FC = () => {
  const { settings } = useDynasty();
  const [activeTab, setActiveTab] = useState<number>(0);

  const visionPillars = [
    {
      title: "Building Multiple Businesses",
      subtitle: "Unconstrained By Single Verticals",
      desc: "Rather than binding our future to a singular company, we engineer a diversified portfolio of ventures that hedge risk, maximize upside, and feed mutual operational synergies.",
      icon: Layers,
    },
    {
      title: "Identifying Emerging Market Opportunities",
      subtitle: "First-Mover Insight & Arbitrage",
      desc: "We actively identify structural shifts in technology, consumer psychology, and market demand before they become saturated by traditional players.",
      icon: Compass,
    },
    {
      title: "Creating Valuable Brands",
      subtitle: "Enduring Cultural & Commercial Capital",
      desc: "We design brands with uncompromising visual standards, compelling narratives, and emotional resonance that command pricing power and sustained customer loyalty.",
      icon: Zap,
    },
    {
      title: "Developing Independent Business Models",
      subtitle: "Autonomous Financial Engines",
      desc: "Every venture is architected with self-sustaining unit economics, distinct executive talent, and isolated balance sheets capable of flourishing independently.",
      icon: Target,
    },
    {
      title: "Scaling Successful Ventures",
      subtitle: "Systematic Hyper-Growth Playbooks",
      desc: "Once product-market resonance is verified, we pour institutional-grade systems, automation, and targeted capital to scale operations smoothly.",
      icon: TrendingUp,
    },
    {
      title: "Building Long-Term Assets",
      subtitle: "Generational Wealth & Sovereign Influence",
      desc: "Our horizon spans decades, not quarterly cycles. We accumulate enduring intellectual property, tangible digital real estate, and permanent capital.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="relative py-28 bg-dynasty-950 border-t border-white/10 overflow-hidden">
      {/* Radiant Color Glows */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] ambient-glow-purple blur-[130px] pointer-events-none opacity-40" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] ambient-glow-blue blur-[130px] pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-card text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4"
          >
            <Compass className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Future Ambition & Vector</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#F5F5F7] leading-tight mb-6"
          >
            {settings.visionHeadline}
          </motion.h2>

          {/* Ambition Statement Glassmorphic Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 rounded-xl glass-card border-dynasty-gold/30 relative overflow-hidden mb-4 shadow-2xl"
          >
            <p className="font-display text-lg sm:text-2xl text-dynasty-gold-light font-medium tracking-wide leading-relaxed">
              "{settings.visionMainStatement}"
            </p>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span className="uppercase tracking-[0.2em] text-zinc-300">Target Horizon: Decade 2026–2036</span>
              <span className="text-[10px] uppercase tracking-wider text-dynasty-gold/90 glass-pill px-3 py-1 rounded-full border border-dynasty-gold/30">
                Future Ambition
              </span>
            </div>
          </motion.div>

          <p className="text-xs text-zinc-400 font-light max-w-xl mx-auto italic">
            *Note: The billion-dollar scale represents our long-term structural destination, disciplined roadmaps, and capital deployment strategy — not an existing valuation.
          </p>
        </div>

        {/* Interactive Ecosystem Visualization & 6 Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Connected Ecosystem Visualization */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl glass-card p-8 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-dynasty-gold block">
                    Architecture Blueprint
                  </span>
                  <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">
                    Multi-Venture Group Ecosystem
                  </h3>
                </div>
                <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full glass-pill text-[10px] font-mono text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-dynasty-gold animate-ping" />
                  <span>Multi-Venture Group</span>
                </div>
              </div>

              {/* Dynamic Interactive SVG Diagram */}
              <div className="relative aspect-square max-w-md mx-auto flex items-center justify-center p-4">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  <defs>
                    <radialGradient id="dynastyCoreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stop-color="#E2D1B8" stop-opacity="0.9" />
                      <stop offset="50%" stop-color="#C5A880" stop-opacity="0.4" />
                      <stop offset="100%" stop-color="#0E1016" stop-opacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="200" cy="200" r="160" fill="none" stroke="rgba(255, 255, 255, 0.08)" stroke-dasharray="4 4" />
                  <circle cx="200" cy="200" r="110" fill="none" stroke="rgba(197, 168, 128, 0.2)" stroke-dasharray="6 6" />

                  {/* Core Value Pillars */}
                  <line x1="200" y1="50" x2="200" y2="200" stroke="#C5A880" stroke-width="1.5" stroke-opacity="0.8" />
                  <line x1="70" y1="290" x2="200" y2="200" stroke="#C5A880" stroke-width="1.5" stroke-opacity="0.8" />
                  <line x1="330" y1="290" x2="200" y2="200" stroke="#C5A880" stroke-width="1.5" stroke-opacity="0.8" />

                  {/* Venture Orbital Branches */}
                  <line x1="200" y1="200" x2="90" y2="120" stroke="#998055" stroke-width="1.2" stroke-opacity="0.6" stroke-dasharray="3 3" />
                  <line x1="200" y1="200" x2="310" y2="120" stroke="#998055" stroke-width="1.2" stroke-opacity="0.6" stroke-dasharray="3 3" />
                  <line x1="200" y1="200" x2="200" y2="340" stroke="#998055" stroke-width="1.2" stroke-opacity="0.6" stroke-dasharray="3 3" />
                  <line x1="200" y1="200" x2="145" y2="335" stroke="#998055" stroke-width="1.2" stroke-opacity="0.6" stroke-dasharray="3 3" />
                  <line x1="200" y1="200" x2="255" y2="335" stroke="#998055" stroke-width="1.2" stroke-opacity="0.6" stroke-dasharray="3 3" />

                  {/* Central Dynasty Core */}
                  <circle cx="200" cy="200" r="50" fill="url(#dynastyCoreGlow)" />
                  <circle cx="200" cy="200" r="32" fill="#0E1016" stroke="#C5A880" stroke-width="2" />
                  <text x="200" y="196" fill="#F5F5F7" font-family="'Cinzel', serif" font-size="8.5" font-weight="bold" text-anchor="middle" letter-spacing="1.5">TRIQOOON</text>
                  <text x="200" y="208" fill="#C5A880" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="600" text-anchor="middle" letter-spacing="2">DYNASTY</text>

                  {/* Core Pillar 1: Trust */}
                  <g>
                    <circle cx="200" cy="50" r="18" fill="#141720" stroke="#C5A880" stroke-width="1.5" />
                    <text x="200" y="53" fill="#E2D1B8" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="bold" text-anchor="middle">TRUST</text>
                    <text x="200" y="26" fill="#8C7250" font-family="'JetBrains Mono', monospace" font-size="6" text-anchor="middle" letter-spacing="1">INTEGRITY</text>
                  </g>

                  {/* Core Pillar 2: Quality */}
                  <g>
                    <circle cx="70" cy="290" r="18" fill="#141720" stroke="#C5A880" stroke-width="1.5" />
                    <text x="70" y="293" fill="#E2D1B8" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="bold" text-anchor="middle">QUALITY</text>
                    <text x="70" y="322" fill="#8C7250" font-family="'JetBrains Mono', monospace" font-size="6" text-anchor="middle" letter-spacing="1">EXCELLENCE</text>
                  </g>

                  {/* Core Pillar 3: Support */}
                  <g>
                    <circle cx="330" cy="290" r="18" fill="#141720" stroke="#C5A880" stroke-width="1.5" />
                    <text x="330" y="293" fill="#E2D1B8" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="bold" text-anchor="middle">SUPPORT</text>
                    <text x="330" y="322" fill="#8C7250" font-family="'JetBrains Mono', monospace" font-size="6" text-anchor="middle" letter-spacing="1">CUSTOMERS</text>
                  </g>

                  {/* Venture Nodes */}
                  <g>
                    <circle cx="90" cy="120" r="15" fill="#0C0D12" stroke="#10B981" stroke-width="1.5" />
                    <text x="90" y="123" fill="#F5F5F7" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="bold" text-anchor="middle">KORE</text>
                  </g>

                  <g>
                    <circle cx="310" cy="120" r="15" fill="#0C0D12" stroke="#F59E0B" stroke-width="1.5" />
                    <text x="310" y="123" fill="#F5F5F7" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="bold" text-anchor="middle">WOOOBEY</text>
                  </g>

                  <g>
                    <circle cx="200" cy="340" r="15" fill="#0C0D12" stroke="#8B5CF6" stroke-width="1.5" />
                    <text x="200" y="343" fill="#F5F5F7" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="bold" text-anchor="middle">TRENDOOOX</text>
                    <circle cx="145" cy="335" r="15" fill="#0C0D12" stroke="#8B5CF6" stroke-width="1.5" />
                    <text x="145" y="338" fill="#F5F5F7" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="bold" text-anchor="middle">TRENDOOOX</text>
                  </g>

                  <g>
                    <circle cx="255" cy="335" r="15" fill="#0C0D12" stroke="#06B6D4" stroke-width="1.5" />
                    <text x="255" y="338" fill="#F5F5F7" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="bold" text-anchor="middle">FINDO</text>
                  </g>
                </svg>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 text-center">
                <span className="text-xs text-zinc-400 font-mono">
                  Autonomous Ventures Powered By Group Synergy & Collective Governance
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: 6 Pillars Breakdown */}
          <div className="lg:col-span-6 space-y-4">
            <div className="mb-2">
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-dynasty-gold">
                Strategic Tenets
              </span>
              <h3 className="font-display font-bold text-2xl text-white mt-1">
                The 6 Pillars of Dynasty Construction
              </h3>
            </div>

            <div className="space-y-3">
              {visionPillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                const isSelected = activeTab === idx;
                return (
                  <motion.div
                    key={pillar.title}
                    onClick={() => setActiveTab(idx)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'glass-card border-dynasty-gold/50 shadow-xl'
                        : 'bg-white/[0.02] border-white/5 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-start space-x-3.5">
                      <div className={`p-2 rounded-lg border ${
                        isSelected
                          ? 'border-dynasty-gold text-dynasty-gold-light bg-dynasty-gold/10'
                          : 'border-white/10 text-zinc-400'
                      }`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-zinc-200">
                            {idx + 1}. {pillar.title}
                          </h4>
                          <span className="text-[10px] font-mono text-dynasty-gold/80 uppercase">
                            Pillar 0{idx + 1}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 font-light mt-1">
                          {pillar.subtitle}
                        </p>
                        {isSelected && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="text-xs text-zinc-300 font-light mt-3 pt-2 border-t border-white/10 leading-relaxed"
                          >
                            {pillar.desc}
                          </motion.p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                to="/vision"
                className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.2em] text-dynasty-gold hover:text-white transition-colors"
              >
                <span>Read Full Vision & Expansion Thesis</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

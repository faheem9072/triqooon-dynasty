import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Target, TrendingUp, Layers, CheckCircle2, Shield, ArrowRight, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../context/DynastyContext';

export const VisionPage: React.FC = () => {
  const { settings, ventures } = useDynasty();

  const horizons = [
    {
      horizon: "HORIZON I (2024–2026)",
      title: "Foundation, Infrastructure & Core Incubation",
      focus: "Establishing operational excellence, validating unit economics, and building foundational cash-flow ventures.",
      milestones: [
        "Incorporate TRIAQOON DYNASTY parent holding framework",
        "Deploy and scale KORE as an enterprise digital solutions engine",
        "Incubate WOOOBEY and TRENDOOOX for market launch",
        "Establish centralized corporate governance & capital recycling systems"
      ],
      badge: "Current Phase"
    },
    {
      horizon: "HORIZON II (2026–2030)",
      title: "Multi-Vertical Expansion & Brand Scaling",
      focus: "Cross-vertical diversification, international market penetration, and aggressive market share acquisition.",
      milestones: [
        "Scale consumer brand and e-commerce logistics globally",
        "Incubate proprietary technology, software, and electronic hardware ventures",
        "Acquire strategic cash-flow businesses in high-growth niches",
        "Build shared executive operational playbooks"
      ],
      badge: "Expansion Target"
    },
    {
      horizon: "HORIZON III (2030–2036)",
      title: "Billion-Dollar Conglomerate Sovereign Asset Scale",
      focus: "Institutional asset consolidation, generational private equity reserves, and sovereign market influence.",
      milestones: [
        "Consolidate multiple independent nine-figure enterprise brand divisions",
        "Deploy strategic sovereign private investment offices",
        "Shape future consumer and enterprise standards internationally",
        "Achieve cumulative group enterprise valuation exceeding $1,000,000,000"
      ],
      badge: "Future Ambition"
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Header */}
      <section className="relative py-20 overflow-hidden border-b border-zinc-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 filter contrast-125"
          style={{ backgroundImage: "url('/assets/images/triaqoon-citadel-aerial.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dynasty-950 via-dynasty-950/90 to-dynasty-950" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-6">
            <Compass className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Strategic Horizon & Investment Thesis</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F5F5F7] mb-6">
            {settings.visionHeadline}
          </h1>

          <div className="p-8 rounded-sm bg-dynasty-900/80 border border-dynasty-gold/30 max-w-3xl mx-auto shadow-2xl mb-6">
            <p className="font-display text-lg sm:text-2xl text-dynasty-gold-light font-medium tracking-wide leading-relaxed">
              "{settings.visionMainStatement}"
            </p>
          </div>

          <p className="text-xs text-zinc-400 font-light max-w-xl mx-auto italic">
            *This statement represents our deliberate, long-term capital compounding and multi-venture expansion ambition, not an existing operational claim.
          </p>
        </div>
      </section>

      {/* The Strategic Architecture */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-28">
          <div className="space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block">
              Conglomerate Mechanics
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-white">
              Why A Dynasty Surpasses A Single Startup
            </h2>
            <p className="text-sm text-zinc-300 font-light leading-relaxed">
              Traditional founders stake everything on a single binary bet. When market dynamics shift, isolated companies face catastrophic fragility.
            </p>
            <p className="text-sm text-zinc-300 font-light leading-relaxed">
              TRIAQOON DYNASTY is engineered under a holding conglomerate model. By founding and acquiring businesses across distinct commercial vectors, we achieve asymmetric upside while distributing systemic risk. Cash flow generated by mature ventures fuels the incubation of breakthrough future ventures.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
              <div className="p-4 bg-dynasty-900/60 border border-zinc-800 rounded-sm">
                <span className="text-xl font-bold font-mono text-dynasty-gold block">Multi-Asset</span>
                <span className="text-xs text-zinc-400">Risk Insulation</span>
              </div>
              <div className="p-4 bg-dynasty-900/60 border border-zinc-800 rounded-sm">
                <span className="text-xl font-bold font-mono text-dynasty-gold block">Self-Funding</span>
                <span className="text-xs text-zinc-400">Internal Velocity</span>
              </div>
            </div>
          </div>

          <div className="relative rounded-sm overflow-hidden border border-zinc-800 shadow-2xl bg-dynasty-900 p-8">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white border-b border-zinc-800 pb-3">
                Core Tenets of Our Multi-Venture Model
              </h3>
              <div className="space-y-3">
                {[
                  { label: "Independent Operational Units", desc: "Each venture runs with dedicated branding, offerings, and customers." },
                  { label: "Centralized Governance & Capital", desc: "Group founders allocate resources with precision and multi-decade horizon." },
                  { label: "Synergistic Cross-Pollination", desc: "Digital power from KORE empowers e-commerce logistics and brand rollouts." },
                  { label: "Long-Term Equity Value", desc: "Focus on compounding durable cash flows and high-value brand equity." }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 p-3 bg-dynasty-950/70 border border-zinc-800/80 rounded-sm">
                    <CheckCircle2 className="w-4 h-4 text-dynasty-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-semibold text-zinc-200 block">{item.label}</span>
                      <span className="text-xs text-zinc-400 font-light">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3-Horizon Strategic Roadmap */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block mb-2">
              Execution Timeline
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-white">
              The Three-Horizon Trajectory
            </h2>
            <p className="text-sm text-zinc-400 font-light mt-2">
              How disciplined capital deployment transitions from current venture proof to a billion-dollar multi-industry empire.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {horizons.map((h, idx) => (
              <div
                key={h.horizon}
                className={`p-8 rounded-sm border flex flex-col justify-between ${
                  idx === 0
                    ? 'bg-dynasty-900 border-dynasty-gold/50 shadow-xl'
                    : 'bg-dynasty-900/40 border-zinc-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-dynasty-gold">
                      {h.horizon}
                    </span>
                    <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border ${
                      idx === 0
                        ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                    }`}>
                      {h.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white mb-3">
                    {h.title}
                  </h3>

                  <p className="text-xs text-zinc-300 font-light leading-relaxed mb-6">
                    {h.focus}
                  </p>

                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                      Target Milestones:
                    </span>
                    {h.milestones.map((ms, mIdx) => (
                      <div key={mIdx} className="flex items-start space-x-2 text-xs text-zinc-400 font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-dynasty-gold mt-1.5 flex-shrink-0" />
                        <span>{ms}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase">
                  <span>TRIAQOON HORIZON 0{idx + 1}</span>
                  <span>{idx === 2 ? 'ULTIMATE DESTINATION' : 'ACTIVE DISCIPLINE'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call To Action */}
        <div className="text-center pt-8 border-t border-zinc-800/80">
          <Link
            to="/ventures"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-dynasty-gold text-dynasty-950 font-semibold text-xs uppercase tracking-[0.2em] rounded-sm hover:brightness-110 shadow-lg"
          >
            <span>Review Current Portfolio Ventures</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

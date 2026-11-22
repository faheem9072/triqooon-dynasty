import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, CheckCircle2, ArrowRight, ShieldCheck, Compass, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../context/DynastyContext';

export const ApproachPage: React.FC = () => {
  const { approach, settings } = useDynasty();

  return (
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Header */}
      <section className="relative py-20 overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 architectural-grid opacity-25 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-6">
            <GitBranch className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Venture Lifecycle & Execution Playbook</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F5F5F7] mb-6">
            FROM IDEAS TO INDUSTRIES
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-light max-w-3xl mx-auto leading-relaxed">
            How three founders systematically transform nascent market opportunities into enduring, institutional-grade commercial empires.
          </p>
        </div>
      </section>

      {/* 5-Step Deep Dive */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {approach.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="p-8 sm:p-12 rounded-sm bg-dynasty-900/40 border border-zinc-800 hover:border-dynasty-gold/40 transition-all duration-400 relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-dynasty-gold via-dynasty-gold/40 to-transparent" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-3">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="font-mono text-3xl sm:text-4xl font-bold text-dynasty-gold">
                      {step.step}
                    </span>
                    <span className="text-zinc-600 font-mono">•</span>
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                      Phase 0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl uppercase tracking-wider text-white">
                    {step.title}
                  </h3>
                  <h4 className="text-xs font-mono text-dynasty-gold-light mt-1">
                    {step.subtitle}
                  </h4>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">
                    {step.description}
                  </p>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    Each phase is gated by strict capital validation checks and tri-founder consensus, ensuring resources are deployed only when unit metrics demonstrate undeniable viability.
                  </p>
                </div>

                <div className="lg:col-span-4 p-5 bg-dynasty-950 rounded-sm border border-zinc-800">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block mb-3">
                    Execution Deliverables:
                  </span>
                  <div className="space-y-2">
                    {step.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-center space-x-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-dynasty-gold flex-shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-dynasty-gold text-dynasty-950 font-semibold text-xs uppercase tracking-[0.2em] rounded-sm hover:brightness-110 shadow-lg"
          >
            <span>Partner With Our Execution Engine</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

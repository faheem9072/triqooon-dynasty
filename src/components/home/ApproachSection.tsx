import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu, GitBranch, Layers, ShieldCheck, Zap } from 'lucide-react';
import { useDynasty } from '../../context/DynastyContext';

export const ApproachSection: React.FC = () => {
  const { approach } = useDynasty();
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section className="relative py-28 bg-dynasty-900 border-t border-zinc-800 overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 architectural-grid-fine opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-dynasty-950 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4">
            <GitBranch className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Methodology & Lifecycle Engine</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#F5F5F7] mb-5">
            FROM IDEAS TO INDUSTRIES.
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-2xl mx-auto leading-relaxed">
            Our disciplined five-step venture execution engine transitions raw market insight into durable, autonomous, and scalable commercial organizations.
          </p>
        </div>

        {/* 5-Step Horizontal Progress Bar & Navigation */}
        <div className="relative mb-16 hidden lg:block">
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-zinc-800 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-dynasty-gold to-dynasty-gold-light -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${(activeStep / (approach.length - 1)) * 100}%` }}
          />

          <div className="relative z-10 flex justify-between">
            {approach.map((step, idx) => (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`group flex flex-col items-center focus:outline-none transition-all ${
                  activeStep === idx ? 'scale-110' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-mono font-bold text-xs transition-all duration-300 ${
                    activeStep === idx
                      ? 'border-dynasty-gold bg-dynasty-950 text-dynasty-gold shadow-[0_0_20px_rgba(197,168,128,0.3)]'
                      : 'border-zinc-700 bg-dynasty-900 text-zinc-400 group-hover:border-zinc-500'
                  }`}
                >
                  {step.step}
                </div>
                <span
                  className={`mt-3 font-display uppercase tracking-widest text-xs font-semibold ${
                    activeStep === idx ? 'text-dynasty-gold-light' : 'text-zinc-400'
                  }`}
                >
                  {step.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Step Showcase Card */}
        <div className="rounded-sm bg-dynasty-950 border border-dynasty-gold/30 p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-dynasty-gold/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-2xl font-bold text-dynasty-gold">
                  {approach[activeStep].step}
                </span>
                <span className="text-zinc-600 font-mono text-sm">•</span>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-400">
                  Phase 0{activeStep + 1} Execution
                </span>
              </div>

              <div>
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-wider text-white">
                  {approach[activeStep].title}
                </h3>
                <h4 className="text-base sm:text-lg text-dynasty-gold font-medium mt-1">
                  {approach[activeStep].subtitle}
                </h4>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                {approach[activeStep].description}
              </p>

              <div className="pt-4 border-t border-zinc-800/80">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500 block mb-3">
                  Strategic Deliverables & Milestones:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {approach[activeStep].details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center space-x-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-dynasty-gold flex-shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Architectural Visual Representation */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-dynasty-900/60 border border-zinc-800 rounded-sm">
              <div className="w-20 h-20 rounded-full bg-dynasty-950 border border-dynasty-gold/40 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(197,168,128,0.15)]">
                <span className="font-display font-bold text-2xl text-dynasty-gold-light">
                  {approach[activeStep].step}
                </span>
              </div>

              <span className="text-xs font-mono uppercase tracking-[0.3em] text-dynasty-gold mb-2">
                Operational Discipline
              </span>
              <p className="text-xs text-zinc-400 text-center font-light leading-relaxed">
                Every step is engineered to build compounding enterprise leverage, eliminating fragility before scaling capital.
              </p>

              {/* Step Navigator controls */}
              <div className="flex items-center space-x-4 mt-8">
                <button
                  type="button"
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                  className="px-3 py-1.5 rounded bg-zinc-800 text-xs font-mono uppercase tracking-wider text-zinc-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-700 transition-colors"
                >
                  Previous
                </button>
                <span className="text-xs font-mono text-zinc-500">
                  {activeStep + 1} / {approach.length}
                </span>
                <button
                  type="button"
                  disabled={activeStep === approach.length - 1}
                  onClick={() => setActiveStep(prev => Math.min(approach.length - 1, prev + 1))}
                  className="px-3 py-1.5 rounded bg-dynasty-gold text-xs font-mono uppercase tracking-wider text-dynasty-950 font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:brightness-110 transition-colors"
                >
                  Next Phase
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

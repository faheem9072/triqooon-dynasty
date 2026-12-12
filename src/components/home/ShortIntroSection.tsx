import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Compass, CheckCircle2, Sparkles, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynasty } from '../../context/DynastyContext';

export const ShortIntroSection: React.FC = () => {
  const { settings } = useDynasty();

  return (
    <section id="short-intro-section" className="relative py-24 bg-dynasty-950 border-t border-white/10 overflow-hidden">
      {/* Ambient Color Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] ambient-glow-gold blur-[120px] pointer-events-none opacity-35" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] ambient-glow-purple blur-[130px] pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        {/* HOME – Short Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center p-8 sm:p-12 rounded-2xl glass-card border-dynasty-gold/30 shadow-2xl"
        >
          <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-5">
            <Sparkles className="w-3.5 h-3.5 text-dynasty-gold" />
            <span>Our Core Belief</span>
          </span>
          <p className="font-display text-lg sm:text-2xl md:text-3xl text-[#F5F5F7] font-medium leading-relaxed tracking-wide">
            "{settings.shortIntro}"
          </p>
        </motion.div>

        {/* ABOUT US + MISSION, VISION & VALUES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: About Us Overview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 p-8 sm:p-10 rounded-xl glass-card flex flex-col justify-between space-y-6"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block mb-2">
                About Us
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-wider text-white mb-4">
                Multiple Ventures. One Reliable Standard.
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed mb-6">
                {settings.aboutSummary}
              </p>

              {/* Mission & Vision Cards */}
              <div className="space-y-4">
                <div className="p-5 rounded-lg bg-black/25 border border-white/10">
                  <div className="flex items-center space-x-2 text-dynasty-gold mb-1.5">
                    <Target className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase tracking-[0.2em] font-semibold">Our Mission</span>
                  </div>
                  <p className="text-sm text-zinc-200 font-light leading-relaxed">
                    {settings.missionStatement}
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-black/25 border border-white/10">
                  <div className="flex items-center space-x-2 text-dynasty-gold mb-1.5">
                    <Compass className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase tracking-[0.2em] font-semibold">Our Vision</span>
                  </div>
                  <p className="text-sm text-zinc-200 font-light leading-relaxed">
                    {settings.visionMainStatement}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Link
                to="/about"
                className="text-xs font-mono uppercase tracking-[0.2em] text-dynasty-gold hover:text-white transition-colors"
              >
                Explore Full Group Profile →
              </Link>
            </div>
          </motion.div>

          {/* Right: Our Values & Why Choose Us */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            {/* Our Values */}
            <div className="p-8 rounded-xl glass-card flex-1">
              <div className="flex items-center space-x-2.5 mb-5">
                <div className="w-9 h-9 rounded-lg glass-pill flex items-center justify-center text-dynasty-gold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-dynasty-gold block">
                    Foundation
                  </span>
                  <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white">
                    Our Values
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {settings.valuesList.map((val, idx) => (
                  <div key={idx} className="p-3.5 rounded-lg bg-black/25 border border-white/10 flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-dynasty-gold flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-zinc-200 font-light leading-snug">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="p-8 rounded-xl glass-card border-dynasty-gold/30 flex-1">
              <div className="flex items-center space-x-2.5 mb-5">
                <div className="w-9 h-9 rounded-lg glass-pill flex items-center justify-center text-dynasty-gold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-dynasty-gold block">
                    The Dynasty Standard
                  </span>
                  <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white">
                    Why Choose Us
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {settings.whyChooseUs.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-lg bg-black/25 border border-white/10 flex items-start space-x-2.5">
                    <span className="w-2 h-2 rounded-full bg-dynasty-gold mt-1.5 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-zinc-200 font-light leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

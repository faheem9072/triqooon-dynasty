import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Building2 } from 'lucide-react';
import { useDynasty } from '../../context/DynastyContext';

export const ContactInfoSection: React.FC = () => {
  const { settings } = useDynasty();

  const details = [
    {
      label: 'Address',
      value: settings.contactAddress,
      icon: MapPin,
      href: undefined,
    },
    {
      label: 'Phone',
      value: settings.contactPhone,
      icon: Phone,
      href: `tel:${settings.contactPhone.replace(/\s+/g, '')}`,
    },
    {
      label: 'Email',
      value: settings.contactEmail,
      icon: Mail,
      href: `mailto:${settings.contactEmail}`,
    },
    {
      label: 'Working Hours',
      value: settings.workingHours,
      icon: Clock,
      href: undefined,
    },
  ];

  return (
    <section id="contact-info-section" className="relative py-24 bg-dynasty-950 border-t border-white/10 overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] ambient-glow-gold blur-[140px] pointer-events-none opacity-25" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl glass-card border-dynasty-gold/30 p-8 sm:p-12 shadow-2xl"
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4">
              <Building2 className="w-3.5 h-3.5 text-dynasty-gold" />
              <span>Official Office Directory</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-white">
              {settings.contactHeadline}
            </h2>
            <p className="text-sm text-zinc-300 font-light mt-2">
              {settings.brandName}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="p-5 rounded-xl bg-black/30 border border-white/10 flex items-start space-x-4"
                >
                  <div className="w-10 h-10 rounded-lg glass-pill flex items-center justify-center text-dynasty-gold flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 block mb-1">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm text-zinc-200 hover:text-dynasty-gold transition-colors font-light break-words"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm text-zinc-200 font-light break-words">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

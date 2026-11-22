import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, Building2, Handshake, MessageSquare, Twitter, Linkedin, Instagram } from 'lucide-react';
import { useDynasty } from '../../context/DynastyContext';

export const ContactSection: React.FC = () => {
  const { settings, submitInquiry } = useDynasty();
  const [inquiryType, setInquiryType] = useState<'general' | 'partnership' | 'proposal'>('general');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await submitInquiry({
        type: inquiryType,
        name: formData.name,
        email: formData.email,
        organization: formData.organization,
        subject: formData.subject || `${inquiryType.toUpperCase()} Enquiry`,
        message: formData.message,
      });

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        organization: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      setErrorMessage('Failed to deliver transmission. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-section" className="relative py-28 bg-dynasty-950 border-t border-zinc-800 overflow-hidden">
      <div className="absolute inset-0 architectural-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Context & Direct Lines */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.3em] mb-4">
                <Handshake className="w-3.5 h-3.5 text-dynasty-gold" />
                <span>Executive Transmissions</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-[#F5F5F7] mb-4">
                {settings.contactHeadline}
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                {settings.contactCopy}
              </p>
            </div>

            {/* Official Contact Box */}
            <div className="p-6 rounded-sm bg-dynasty-900/60 border border-zinc-800 space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-dynasty-gold block">
                Official Correspondence
              </span>

              <div className="flex items-center space-x-3 text-zinc-300">
                <div className="p-2 rounded bg-dynasty-950 border border-zinc-800 text-dynasty-gold">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-zinc-500 block">General Contact Email</span>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="text-sm font-mono text-zinc-200 hover:text-dynasty-gold transition-colors"
                  >
                    {settings.contactEmail}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-800/80 flex items-center space-x-4">
                {settings.socialLinks.twitter && (
                  <a
                    href={settings.socialLinks.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded bg-dynasty-950 border border-zinc-800 text-zinc-400 hover:text-dynasty-gold transition-colors"
                    title="Twitter / X"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
                {settings.socialLinks.linkedin && (
                  <a
                    href={settings.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded bg-dynasty-950 border border-zinc-800 text-zinc-400 hover:text-dynasty-gold transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {settings.socialLinks.instagram && (
                  <a
                    href={settings.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded bg-dynasty-950 border border-zinc-800 text-zinc-400 hover:text-dynasty-gold transition-colors"
                    title="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Ambition Stamp */}
            <div className="border-l-2 border-dynasty-gold/60 pl-4 py-1">
              <span className="font-display text-xs uppercase tracking-widest text-zinc-400 block">
                {settings.primaryStatement}
              </span>
              <span className="text-[11px] font-mono text-zinc-500">
                Discretion & strict confidentiality upheld for all executive proposals.
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Multi-Type Transmission Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-sm bg-dynasty-900/80 border border-zinc-800 shadow-2xl backdrop-blur-md relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-dynasty-gold-dark via-dynasty-gold to-dynasty-gold-light" />

              {/* Inquiry Type Selector Tabs */}
              <div className="grid grid-cols-3 gap-2 p-1 bg-dynasty-950 rounded-sm border border-zinc-800 mb-8">
                <button
                  type="button"
                  onClick={() => setInquiryType('general')}
                  className={`py-2 px-3 text-xs font-mono uppercase tracking-wider rounded-sm transition-all flex items-center justify-center space-x-1.5 ${
                    inquiryType === 'general'
                      ? 'bg-dynasty-gold text-dynasty-950 font-bold shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">General</span>
                </button>

                <button
                  type="button"
                  onClick={() => setInquiryType('partnership')}
                  className={`py-2 px-3 text-xs font-mono uppercase tracking-wider rounded-sm transition-all flex items-center justify-center space-x-1.5 ${
                    inquiryType === 'partnership'
                      ? 'bg-dynasty-gold text-dynasty-950 font-bold shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Handshake className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Partnership</span>
                </button>

                <button
                  type="button"
                  onClick={() => setInquiryType('proposal')}
                  className={`py-2 px-3 text-xs font-mono uppercase tracking-wider rounded-sm transition-all flex items-center justify-center space-x-1.5 ${
                    inquiryType === 'proposal'
                      ? 'bg-dynasty-gold text-dynasty-950 font-bold shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Proposal</span>
                </button>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-2xl uppercase tracking-wider text-white">
                    Transmission Dispatched
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 font-light max-w-md mx-auto leading-relaxed">
                    Thank you. Your {inquiryType} inquiry has been logged directly into the TRIAQOON Executive Dispatch registry. Our founders will review your correspondence.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono uppercase tracking-widest rounded-sm"
                  >
                    Submit Another Transmission
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMessage && (
                    <div className="p-3 bg-red-950/60 border border-red-800 text-red-300 text-xs rounded-sm">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alexander Vance"
                        className="w-full px-4 py-3 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-dynasty-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                        Executive Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alexander@domain.com"
                        className="w-full px-4 py-3 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-dynasty-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. Vance Capital Group"
                        className="w-full px-4 py-3 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-dynasty-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                        Subject / Brief Header
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Strategic Alliance Discussion"
                        className="w-full px-4 py-3 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-dynasty-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                      Proposal / Message Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline your proposal, synergy concept, or specific venture context..."
                      className="w-full px-4 py-3 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-dynasty-gold transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-dynasty-gold-light via-dynasty-gold to-dynasty-gold-dark text-dynasty-950 font-semibold text-xs uppercase tracking-[0.25em] rounded-sm hover:brightness-110 transition-all flex items-center justify-center space-x-2 shadow-[0_0_25px_rgba(197,168,128,0.25)] disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? 'Transmitting...' : 'Dispatch Transmission'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

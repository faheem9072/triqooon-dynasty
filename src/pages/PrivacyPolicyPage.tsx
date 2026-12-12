import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';
import { useDynasty } from '../context/DynastyContext';

export const PrivacyPolicyPage: React.FC = () => {
  const { settings } = useDynasty();

  return (
    <div className="pt-32 pb-20 bg-dynasty-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-dynasty-gold mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="p-8 sm:p-12 rounded-2xl glass-card space-y-8">
          <div className="border-b border-white/10 pb-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-pill text-[10px] font-mono uppercase tracking-[0.25em] text-dynasty-gold mb-4">
              <Shield className="w-3.5 h-3.5" />
              <span>Legal Documentation</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl uppercase text-white">
              Privacy Policy
            </h1>
            <p className="text-xs font-mono text-zinc-400 mt-2">
              {settings.brandName} • Effective Year: 2026
            </p>
          </div>

          <div className="space-y-6 text-sm text-zinc-300 font-light leading-relaxed">
            <div>
              <h2 className="font-display font-semibold text-lg text-white mb-2">1. Information We Collect</h2>
              <p>
                {settings.brandName} respects your privacy. We collect only information directly provided by visitors or clients across our business divisions (including Web Design & Development, Wooobey for Kids, and Smart Display Products) to deliver products, services, and customer support.
              </p>
            </div>

            <div>
              <h2 className="font-display font-semibold text-lg text-white mb-2">2. How We Use Information</h2>
              <p>
                Information is used strictly for transparent business operations, order fulfillment, pre-sale and after-sale support, and improving service quality. We never sell or rent personal data to third parties.
              </p>
            </div>

            <div>
              <h2 className="font-display font-semibold text-lg text-white mb-2">3. Data Protection & Integrity</h2>
              <p>
                Consistent with our group value of integrity in every deal, we maintain strict safeguards across all divisions to protect client and customer records from unauthorized access.
              </p>
            </div>

            <div>
              <h2 className="font-display font-semibold text-lg text-white mb-2">4. Contact Regarding Privacy</h2>
              <p>
                For questions regarding this Privacy Policy, please reach out to our registered office ({settings.contactAddress}) or email {settings.contactEmail} during working hours ({settings.workingHours}).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

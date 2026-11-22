import React from 'react';
import { CinematicHero } from '../components/home/CinematicHero';
import { FoundersSection } from '../components/founders/FoundersSection';
import { VisionSection } from '../components/home/VisionSection';
import { EcosystemSection } from '../components/home/EcosystemSection';
import { ApproachSection } from '../components/home/ApproachSection';
import { FutureVenturesSection } from '../components/home/FutureVenturesSection';
import { PrinciplesSection } from '../components/home/PrinciplesSection';
import { ContactSection } from '../components/home/ContactSection';

export const HomePage: React.FC = () => {
  return (
    <div className="relative">
      <CinematicHero />
      <FoundersSection />
      <VisionSection />
      <EcosystemSection />
      <ApproachSection />
      <FutureVenturesSection />
      <PrinciplesSection />
      <ContactSection />
    </div>
  );
};

import React from 'react';
import { CinematicHero } from '../components/home/CinematicHero';
import { ShortIntroSection } from '../components/home/ShortIntroSection';
import { FoundersSection } from '../components/founders/FoundersSection';
import { VisionSection } from '../components/home/VisionSection';
import { EcosystemSection } from '../components/home/EcosystemSection';
import { ApproachSection } from '../components/home/ApproachSection';
import { FutureVenturesSection } from '../components/home/FutureVenturesSection';
import { PrinciplesSection } from '../components/home/PrinciplesSection';
import { ContactInfoSection } from '../components/home/ContactInfoSection';

export const HomePage: React.FC = () => {
  return (
    <div className="relative">
      <CinematicHero />
      <ShortIntroSection />
      <EcosystemSection />
      <FoundersSection />
      <VisionSection />
      <ApproachSection />
      <FutureVenturesSection />
      <PrinciplesSection />
      <ContactInfoSection />
    </div>
  );
};

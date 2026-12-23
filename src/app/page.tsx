import { BrandWall } from '@/components/BrandWall';
import { CreatorsSection } from '@/components/CreatorsSection';
import { Footer } from '@/components/Footer';
import { GarnierSection } from '@/components/GarnierSection';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { PartnerSection } from '@/components/PartnerSection';
import { ScaleSection } from '@/components/ScaleSection';
import { ServicesSection } from '@/components/ServicesSection';
import { WorkflowSection } from '@/components/WorkflowSection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <ScaleSection />
        <ServicesSection />
        <WorkflowSection />
        <CreatorsSection />
        <GarnierSection />
        <BrandWall />
        <PartnerSection />
      </main>
      <Footer />
    </>
  );
}

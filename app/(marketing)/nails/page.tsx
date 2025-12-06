import { type Metadata } from 'next';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/navigation/Footer';
import Hero from './sections/Hero';
import SocialProof from './sections/SocialProof';
import ValueProps from './sections/ValueProps';
import Features from './sections/Features';
import DeepDives from './sections/DeepDives';
import UseCases from './sections/UseCases';
import Testimonials from './sections/Testimonials';
import Pricing from './sections/Pricing';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';

export const metadata: Metadata = {
  title: 'TODO: Page title - Nailgyatsang',
  description: 'TODO: Page description placeholder for SEO',
};

export default function NailsPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <ValueProps />
        <Features />
        <DeepDives />
        <UseCases />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}


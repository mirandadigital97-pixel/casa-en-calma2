import React from 'react';
import { ProgressBar } from './components/ProgressBar';
import { OfferBar } from './components/OfferBar';
import { Hero } from './components/Hero';
import { AboutMe } from './components/AboutMe';
import { ModulesSection } from './components/ModulesSection';
import { TransformationStory } from './components/TransformationStory';
import { PricingSection } from './components/PricingSection';
import { GlobalAvailability } from './components/GlobalAvailability';
import { BonusSection } from './components/BonusSection';
import { Testimonials } from './components/Testimonials';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
export function App() {
  return (
    <>
      <ProgressBar />
      <OfferBar />
      <Hero />
      <AboutMe />
      <ModulesSection />
      <TransformationStory />
      <PricingSection />
      <GlobalAvailability />
      <BonusSection />
      <Testimonials />
      <GuaranteeSection />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>);

}
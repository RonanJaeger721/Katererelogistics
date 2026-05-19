/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/layout/WhatsAppButton';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Industries from './components/sections/Industries';
import HowItWorks from './components/sections/HowItWorks';
import Fleet from './components/sections/Fleet';
import Gallery from './components/sections/Gallery';
import Testimonials from './components/sections/Testimonials';
import QuoteForm from './components/sections/QuoteForm';
import Contact from './components/sections/Contact';
import FAQ from './components/sections/FAQ';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-light selection:bg-brand-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Industries />
        <HowItWorks />
        <Fleet />
        <Gallery />
        <Testimonials />
        <QuoteForm />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

import React, { useEffect } from 'react';
import { Navbar, Footer, FloatingActions } from './components/Layout';
import { Hero, QuickAppointment, TrustStats } from './components/sections/HeroGroup';
import { Treatments, FeaturedTreatment } from './components/sections/TreatmentGroup';
import { WhyChooseUs, Doctors, BeforeAfter } from './components/sections/AboutGroup';
import { PatientJourney, Technology, Testimonials, GoogleReviews } from './components/sections/TrustGroup';
import { SpecialOffer, Emergency, Family, FAQ } from './components/sections/InfoGroup';
import { Booking, Contact, Map, Blog } from './components/sections/ContactGroup';

export default function App() {
  // Smooth scroll for hash links on load if present
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <div className="font-sans antialiased text-primary selection:bg-accent/30 selection:text-primary">
      <Navbar />
      
      <main>
        <Hero />
        <QuickAppointment />
        <TrustStats />
        
        <Treatments />
        <FeaturedTreatment />
        
        <WhyChooseUs />
        <Doctors />
        <BeforeAfter />
        
        <PatientJourney />
        <Technology />
        <Testimonials />
        <GoogleReviews />
        
        <SpecialOffer />
        <Emergency />
        <Family />
        
        <Booking />
        <FAQ />
        
        <Blog />
        <Contact />
        <Map />
      </main>
      
      <Footer />
      <FloatingActions />
    </div>
  );
}

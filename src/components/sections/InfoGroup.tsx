import React, { useState } from 'react';
import { Button, Container, Section, SectionTitle } from '../ui';
import { Phone, MessageCircle, Plus, Minus, ShieldAlert } from 'lucide-react';
import { config } from '../../data/config';
import { cn } from '../../utils';

export function SpecialOffer() {
  return (
    <Section bg="primary">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-[10px] font-bold tracking-widest uppercase mb-6">
              New Patient Offer
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Start Your Smile Journey
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-lg">
              Speak with our dental team about your goals and explore suitable treatment options with a complimentary initial consultation.
            </p>
            <Button variant="white" size="lg" onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}>
              Claim Your Appointment
            </Button>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1590623308779-1bf452b490d1?auto=format&fit=crop&q=80&w=1000" 
                alt="Happy Patient" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function Emergency() {
  return (
    <Section bg="white" className="border-b border-gray-100">
      <Container>
        <div className="bg-red-50 rounded-3xl p-8 md:p-12 border border-red-100 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-start mb-8 md:mb-0 md:mr-12">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center text-red-600 mr-6 flex-shrink-0">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-3">
                Need Urgent Dental Care?
              </h2>
              <p className="text-slate-gray max-w-xl">
                If you're experiencing unexpected dental discomfort or an urgent dental concern, contact our clinic immediately to discuss the next available appointment.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto flex-shrink-0">
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white border-0" 
              onClick={() => window.location.href = `tel:${config.phone.replace(/[^0-9+]/g, '')}`}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
            <Button 
              variant="outline"
              className="border-red-200 text-red-600 hover:bg-red-50"
              onClick={() => window.open(`https://wa.me/${config.whatsapp}`, '_blank')}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp Us
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function Family() {
  const benefits = [
    'Children\'s Dentistry',
    'Preventive Care',
    'Routine Checkups',
    'Family Appointments'
  ];

  return (
    <Section bg="secondary">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative rounded-2xl overflow-hidden aspect-[4/3]">
            <img 
              src="https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&q=80&w=1000" 
              alt="Family Dentistry" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="order-1 lg:order-2">
            <SectionTitle 
              title="Dental Care for the Whole Family"
              subtitle="We create a welcoming, comfortable environment for patients of all ages, ensuring your entire family maintains healthy smiles."
              centered={false}
            />
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-center text-primary font-medium bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent mr-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>
            
            <Button onClick={() => document.querySelector('#treatments')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Family Dentistry
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function FAQ() {
  const faqs = [
    { q: 'What services does the clinic provide?', a: 'We offer comprehensive dental care including general dentistry, cosmetic procedures, orthodontics, dental implants, pediatric dentistry, and emergency care.' },
    { q: 'How do I book an appointment?', a: 'You can easily book an appointment by filling out the form on our website, calling our clinic directly, or messaging us on WhatsApp.' },
    { q: 'Do you accept emergency dental appointments?', a: 'Yes, we prioritize dental emergencies and aim to see patients experiencing severe pain or urgent dental issues on the same day.' },
    { q: 'How long does a dental appointment take?', a: 'A standard checkup and cleaning usually takes about 45-60 minutes. More complex treatments will require longer, which we will discuss during your consultation.' },
    { q: 'Do you offer cosmetic dentistry?', a: 'Yes, we specialize in cosmetic dentistry including professional teeth whitening, porcelain veneers, and complete smile makeovers.' },
    { q: 'Do you offer dental implants?', a: 'Yes, our specialists provide comprehensive implant services, from single tooth replacements to full mouth restorations.' },
    { q: 'Can children visit the clinic?', a: 'Absolutely. We offer pediatric dentistry in a warm, child-friendly environment to make early dental visits positive and stress-free.' },
    { q: 'What should I bring to my first appointment?', a: 'Please bring valid ID, any previous dental records or X-rays if available, and a list of current medications.' }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section bg="white">
      <Container>
        <SectionTitle 
          title="Frequently Asked Questions" 
          centered 
        />
        
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={cn(
                "border rounded-xl overflow-hidden transition-colors duration-200",
                openIndex === i ? "border-accent bg-accent/5" : "border-gray-200 bg-white"
              )}
            >
              <button 
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-bold text-primary pr-8">{faq.q}</span>
                <span className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors",
                  openIndex === i ? "bg-accent text-white" : "bg-gray-100 text-slate-gray"
                )}>
                  {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              
              <div 
                className={cn(
                  "px-6 overflow-hidden transition-all duration-300 ease-in-out",
                  openIndex === i ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <p className="text-slate-gray">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

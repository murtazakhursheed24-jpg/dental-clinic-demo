import React from 'react';
import { Button, Container, Section, SectionTitle } from '../ui';
import { treatments } from '../../data/config';
import { CheckCircle2 } from 'lucide-react';
import * as Icons from 'lucide-react';

// Helper to render lucide icon dynamically
const IconRenderer = ({ name, className }: { name: string, className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Activity className={className} />;
  return <IconComponent className={className} />;
};

export function Treatments() {
  return (
    <Section id="treatments" bg="secondary">
      <Container>
        <SectionTitle 
          label="Comprehensive Dental Care"
          title="Everything you need for a healthy, confident smile—all under one roof."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treatment) => (
            <div 
              key={treatment.id} 
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-accent transition-colors group flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
                <IconRenderer name={treatment.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">
                {treatment.name}
              </h3>
              <p className="text-sm text-slate-gray leading-relaxed mb-6 flex-grow">
                {treatment.shortDescription}
              </p>
              <a 
                href="#contact" 
                className="inline-flex items-center text-xs font-bold text-accent hover:text-accent-hover transition-colors uppercase tracking-wider mt-auto"
              >
                Learn More <Icons.ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function FeaturedTreatment() {
  return (
    <Section bg="white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-lg relative aspect-[4/3] lg:aspect-auto lg:h-[600px]">
            <img 
              src="https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?auto=format&fit=crop&q=80&w=1200" 
              alt="Cosmetic Dentistry" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="order-1 lg:order-2">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold tracking-widest uppercase mb-6">
              Cosmetic Dentistry
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-primary leading-tight">
              Your Smile. Your Confidence.
            </h2>
            <p className="text-lg text-slate-gray mb-8">
              Transform your appearance and boost your self-esteem with our premium cosmetic dentistry services. We design custom treatment plans to give you the flawless, natural-looking smile you have always wanted.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                'Personalized Treatment Planning',
                'Natural-Looking Results',
                'Modern Technology',
                'Comfortable Experience'
              ].map((benefit, i) => (
                <li key={i} className="flex items-center text-primary font-medium">
                  <CheckCircle2 className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
            
            <Button size="lg" onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Cosmetic Dentistry
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}

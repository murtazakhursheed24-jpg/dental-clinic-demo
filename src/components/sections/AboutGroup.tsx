import React, { useState } from 'react';
import { Button, Container, Section, SectionTitle } from '../ui';
import { doctors, beforeAfterCases } from '../../data/config';
import { Award, Sparkles, Heart, Shield, X, ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../../utils';

export function WhyChooseUs() {
  const reasons = [
    {
      title: 'Experienced Professionals',
      description: 'Skilled dental professionals focused on high-quality patient care.',
      icon: Award
    },
    {
      title: 'Modern Technology',
      description: 'Advanced tools and modern treatment techniques for better outcomes.',
      icon: Sparkles
    },
    {
      title: 'Patient-Centered Care',
      description: 'Treatment plans designed entirely around your individual needs.',
      icon: Heart
    },
    {
      title: 'Comfortable Environment',
      description: 'A calm, welcoming clinic designed to reduce dental anxiety.',
      icon: Shield
    }
  ];

  return (
    <Section bg="primary">
      <Container>
        <SectionTitle 
          title="Why Patients Choose Lumina Dental" 
          light 
          centered 
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6">
                <reason.icon className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="text-xl font-display font-medium text-white mb-3">{reason.title}</h3>
              <p className="text-white/70">{reason.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Doctors() {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);

  const activeDoctor = doctors.find(d => d.id === selectedDoctor);

  return (
    <Section id="doctors" bg="white">
      <Container>
        <SectionTitle 
          label="Meet Your Dental Care Team"
          title="Expert Care from Compassionate Professionals"
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map(doctor => (
            <div 
              key={doctor.id} 
              className="group cursor-pointer"
              onClick={() => setSelectedDoctor(doctor.id)}
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative">
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-medium flex items-center">
                    View Profile <ArrowRight className="w-4 h-4 ml-2" />
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-1">{doctor.name}</h3>
              <p className="text-accent text-[10px] font-bold uppercase tracking-widest mb-2">{doctor.specialty}</p>
              <p className="text-slate-gray text-sm">{doctor.shortDescription}</p>
            </div>
          ))}
        </div>

        {/* Doctor Profile Modal */}
        {activeDoctor && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div 
              className="absolute inset-0 bg-primary/80 backdrop-blur-sm" 
              onClick={() => setSelectedDoctor(null)}
            ></div>
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 animate-in fade-in zoom-in-95 duration-200">
              <button 
                onClick={() => setSelectedDoctor(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-gray-200 transition-colors z-20"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-2/5">
                  <img src={activeDoctor.image} alt={activeDoctor.name} className="w-full h-full object-cover aspect-square md:aspect-auto" />
                </div>
                <div className="w-full md:w-3/5 p-8 md:p-12">
                  <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold tracking-wider uppercase mb-4">
                    {activeDoctor.specialty}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">
                    {activeDoctor.name}
                  </h2>
                  <p className="text-slate-gray mb-6">{activeDoctor.yearsOfExperience} Years of Experience</p>
                  
                  <div className="prose prose-slate mb-8">
                    <p>{activeDoctor.biography}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                    <div>
                      <h4 className="font-bold text-primary mb-3">Qualifications</h4>
                      <ul className="space-y-2 text-sm text-slate-gray">
                        {activeDoctor.qualifications.map((q, i) => (
                          <li key={i} className="flex items-start"><span className="text-accent mr-2">•</span>{q}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-3">Areas of Expertise</h4>
                      <ul className="space-y-2 text-sm text-slate-gray">
                        {activeDoctor.expertise.map((e, i) => (
                          <li key={i} className="flex items-start"><span className="text-accent mr-2">•</span>{e}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <Button fullWidth size="lg" onClick={() => {
                    setSelectedDoctor(null);
                    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
                  }}>
                    Book With {activeDoctor.name}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}

export function BeforeAfter() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % beforeAfterCases.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + beforeAfterCases.length) % beforeAfterCases.length);

  const currentCase = beforeAfterCases[currentIndex];

  return (
    <Section bg="secondary">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionTitle 
            title="Real Smile Transformations" 
            subtitle="See the life-changing results of our premium dental treatments."
            centered={false}
          />
          <div className="flex gap-4 mb-4 md:mb-16">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm p-4 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <div className="relative rounded-2xl overflow-hidden">
              <img src={currentCase.beforeImage} alt="Before Treatment" className="w-full aspect-[4/3] object-cover" />
              <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium">
                Before
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden">
              <img src={currentCase.afterImage} alt="After Treatment" className="w-full aspect-[4/3] object-cover" />
              <div className="absolute top-4 right-4 bg-accent text-white px-4 py-2 rounded-full text-sm font-medium">
                After
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <h3 className="text-xl font-bold text-primary mb-2">{currentCase.treatmentName}</h3>
            <p className="text-sm text-slate-gray max-w-2xl mx-auto">
              Individual results may vary. Treatment suitability is determined following a professional dental assessment.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

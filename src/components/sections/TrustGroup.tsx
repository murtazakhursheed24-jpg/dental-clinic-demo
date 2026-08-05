import React from 'react';
import { Button, Container, Section, SectionTitle } from '../ui';
import { reviews } from '../../data/config';
import { Star, CheckCircle, Clock, ShieldCheck, Microscope } from 'lucide-react';

export function PatientJourney() {
  const steps = [
    { num: '01', title: 'Book', desc: 'Choose a convenient appointment time.' },
    { num: '02', title: 'Consultation', desc: 'Meet your dentist and discuss your concerns.' },
    { num: '03', title: 'Personalized Plan', desc: 'Receive a treatment plan designed around your needs.' },
    { num: '04', title: 'Confident Smile', desc: 'Move forward with professional dental care.' }
  ];

  return (
    <Section bg="white">
      <Container>
        <SectionTitle 
          title="Your Visit, Made Simple" 
          subtitle="A streamlined, stress-free process from your first click to your final smile."
          centered 
        />
        
        <div className="relative mt-16">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gray-200"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6">
            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col md:items-center md:text-center group">
                <div className="w-16 h-16 rounded-full bg-secondary border-4 border-white shadow-sm flex items-center justify-center text-xl font-bold text-primary mb-6 transition-colors group-hover:bg-accent group-hover:text-white">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                <p className="text-slate-gray">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function Technology() {
  const techs = [
    { icon: Microscope, title: 'Digital X-Rays', desc: 'Lower radiation, instant high-resolution imaging for precise diagnosis.' },
    { icon: CheckCircle, title: '3D Dental Scanning', desc: 'Comfortable digital impressions without messy, uncomfortable molds.' },
    { icon: SparklesIcon, title: 'Digital Smile Design', desc: 'Preview your new smile virtually before beginning any cosmetic treatment.' },
    { icon: ShieldCheck, title: 'Modern Sterilization', desc: 'Hospital-grade sterilization protocols exceeding industry safety standards.' }
  ];

  return (
    <Section bg="primary" id="about">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionTitle 
              label="Advanced Care"
              title="Modern Technology. Better Experience."
              subtitle="We invest in the latest dental technology to make your treatments faster, more comfortable, and highly precise."
              light
              centered={false}
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {techs.map((tech, i) => (
                <div key={i}>
                  <tech.icon className="w-8 h-8 text-accent mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">{tech.title}</h3>
                  <p className="text-white/70 text-sm">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="rounded-2xl overflow-hidden aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000" 
              alt="Modern Dental Technology" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}

// Sparkles fallback if not imported properly
function SparklesIcon(props: any) {
  return <Star {...props} />;
}

export function Testimonials() {
  return (
    <Section bg="secondary" id="reviews">
      <Container>
        <SectionTitle 
          title="What Our Patients Say" 
          centered 
        />
        
        <div className="flex overflow-x-auto pb-12 snap-x snap-mandatory hide-scrollbar gap-6">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-white p-8 rounded-2xl shadow-sm min-w-[320px] md:min-w-[400px] snap-center flex-shrink-0 border border-gray-100 flex flex-col"
            >
              <div className="flex text-yellow-400 mb-6">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-primary text-lg font-medium leading-relaxed mb-8 flex-grow">
                "{review.text}"
              </p>
              <div className="flex items-center mt-auto">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary font-bold text-lg mr-4">
                  {review.patientName.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-primary">{review.patientName}</p>
                  <p className="text-sm text-slate-gray">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function GoogleReviews() {
  return (
    <Section bg="white" className="py-12 border-b border-gray-100">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <div className="flex items-center mb-6 md:mb-0">
            <div className="mr-6">
              <p className="text-5xl font-bold text-primary mb-2">4.9<span className="text-2xl text-slate-gray font-normal">/5</span></p>
              <div className="flex text-yellow-400">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-current" />)}
              </div>
            </div>
            <div>
              <p className="font-bold text-primary text-lg">Excellent</p>
              <p className="text-slate-gray">Based on 500+ patient reviews</p>
            </div>
          </div>
          
          <Button variant="outline" onClick={() => window.open('#', '_blank')}>
            Read All Reviews
          </Button>
        </div>
      </Container>
    </Section>
  );
}

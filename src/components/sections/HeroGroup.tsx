import React from 'react';
import { Button, Container, Section } from '../ui';
import { config } from '../../data/config';
import { Star, Calendar, ChevronRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent z-10 pointer-events-none"></div>
        <div className="w-full h-full bg-[#E8EDEA] flex items-center justify-center"></div>
      </div>
      
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl pt-8">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold tracking-widest uppercase mb-4">
              Premium Dental Care
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-6 text-primary">
              A Healthier Smile <br className="hidden md:block"/><span className="text-accent">Starts Here.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-md">
              Modern dentistry, personalized care, and a comfortable experience designed around you and your smile.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10 items-start sm:items-center">
              <Button size="lg" onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}>
                Explore Treatments
              </Button>
              
              <div className="flex items-center gap-4 sm:pl-4 mt-4 sm:mt-0">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden`}>
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-400 text-xs">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                  <p className="text-xs font-bold text-primary mt-0.5">2,000+ Happy Patients</p>
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center text-sm font-bold text-accent">
              <Calendar className="w-4 h-4 mr-2" />
              Same-Day Appointments Available
            </div>
          </div>
          
          <div className="relative h-full flex items-center justify-center lg:-mr-12">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Dental Clinic" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute bottom-10 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <div>
                <p className="text-xl font-bold text-primary">{config.stats.rating}/5</p>
                <p className="text-[10px] font-bold tracking-widest text-slate-gray uppercase">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function QuickAppointment() {
  return (
    <div className="relative -mt-10 z-20 px-4 md:px-0">
      <Container>
        <div className="bg-primary rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between text-white">
          <form className="flex w-full flex-col md:flex-row gap-4 items-end" onSubmit={(e) => { e.preventDefault(); document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' }); }}>
            <div className="w-full md:flex-1 md:px-4 md:border-r border-white/10">
              <label htmlFor="qa-name" className="block text-[10px] uppercase opacity-60 mb-2 font-bold tracking-widest">Full Name</label>
              <input type="text" id="qa-name" className="w-full bg-transparent border-none p-0 text-white placeholder-white/30 focus:ring-0 font-medium" placeholder="John Doe" required />
            </div>
            <div className="w-full md:flex-1 md:px-4 md:border-r border-white/10">
              <label htmlFor="qa-phone" className="block text-[10px] uppercase opacity-60 mb-2 font-bold tracking-widest">Phone</label>
              <input type="tel" id="qa-phone" className="w-full bg-transparent border-none p-0 text-white placeholder-white/30 focus:ring-0 font-medium" placeholder="Phone number" required />
            </div>
            <div className="w-full md:flex-1 md:px-4 md:border-r border-white/10">
              <label htmlFor="qa-treatment" className="block text-[10px] uppercase opacity-60 mb-2 font-bold tracking-widest">Treatment</label>
              <select id="qa-treatment" className="w-full bg-transparent border-none p-0 text-white focus:ring-0 font-medium [&>option]:text-slate-900">
                <option>General Checkup</option>
                <option>Teeth Whitening</option>
                <option>Dental Implants</option>
                <option>Emergency Care</option>
              </select>
            </div>
            <div className="w-full md:w-auto mt-4 md:mt-0 md:pl-8">
              <Button type="submit" size="lg" fullWidth>Request Appointment</Button>
            </div>
          </form>
        </div>
      </Container>
    </div>
  );
}

export function TrustStats() {
  return (
    <Section bg="white" className="pt-24 pb-16">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
          <div className="text-center px-4">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{config.stats.yearsExperience}+</p>
            <p className="text-[10px] text-slate-gray font-bold uppercase tracking-widest">Years Exp</p>
          </div>
          <div className="text-center px-4">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{config.stats.happyPatients.toLocaleString()}+</p>
            <p className="text-[10px] text-slate-gray font-bold uppercase tracking-widest">Happy Patients</p>
          </div>
          <div className="text-center px-4">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{config.stats.treatments.toLocaleString()}+</p>
            <p className="text-[10px] text-slate-gray font-bold uppercase tracking-widest">Treatments</p>
          </div>
          <div className="text-center px-4">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{config.stats.rating}/5</p>
            <p className="text-[10px] text-slate-gray font-bold uppercase tracking-widest">Google Rating</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

import React, { useState } from 'react';
import { Button, Container, Section, SectionTitle } from '../ui';
import { config, blogPosts, treatments, doctors } from '../../data/config';
import { Clock, MapPin, Phone, Mail, MessageCircle, Calendar as CalendarIcon, ArrowRight, CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils';

export function Booking() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <Section bg="secondary" id="booking">
      <Container>
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-5">
            <div className="md:col-span-2 bg-primary p-8 md:p-12 text-white flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-6">Book Your Appointment</h2>
              <p className="text-white/70 mb-8 leading-relaxed">
                Take the first step towards a healthier, more confident smile. Request your appointment today.
              </p>
              <ul className="space-y-4 text-white/90">
                <li className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-accent mr-3" /> Same-day emergencies
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-accent mr-3" /> Modern, comfortable care
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-accent mr-3" /> Experienced specialists
                </li>
              </ul>
            </div>
            
            <div className="md:col-span-3 p-8 md:p-12">
              {isSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-in zoom-in-95 duration-500">
                  <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-primary mb-4">Thank You!</h3>
                  <p className="text-slate-gray mb-8">
                    Your appointment request has been received. Our team will contact you shortly to confirm your booking time.
                  </p>
                  <Button onClick={() => {
                    setIsSuccess(false);
                    setStep(1);
                  }}>Book Another Appointment</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {step === 1 && (
                    <div className="animate-in fade-in duration-300">
                      <h3 className="text-xl font-bold text-primary mb-4">1. Select Treatment</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {treatments.map(t => (
                          <label key={t.id} className="cursor-pointer">
                            <input type="radio" name="treatment" className="peer sr-only" required />
                            <div className="p-4 rounded-xl border border-gray-200 peer-checked:border-accent peer-checked:bg-accent/5 hover:bg-gray-50 transition-colors">
                              <span className="font-medium text-primary block">{t.name}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                      <div className="mt-8 flex justify-end">
                        <Button type="button" onClick={() => setStep(2)}>Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                      <h3 className="text-xl font-bold text-primary mb-4">2. Select Preferred Dentist (Optional)</h3>
                      <div className="grid grid-cols-1 gap-3">
                        <label className="cursor-pointer">
                          <input type="radio" name="dentist" className="peer sr-only" defaultChecked />
                          <div className="p-4 rounded-xl border border-gray-200 peer-checked:border-accent peer-checked:bg-accent/5 flex items-center">
                            <span className="font-medium text-primary">No Preference - First Available</span>
                          </div>
                        </label>
                        {doctors.map(d => (
                          <label key={d.id} className="cursor-pointer">
                            <input type="radio" name="dentist" className="peer sr-only" />
                            <div className="p-4 rounded-xl border border-gray-200 peer-checked:border-accent peer-checked:bg-accent/5 flex items-center">
                              <div className="w-10 h-10 rounded-full overflow-hidden mr-4">
                                <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <span className="font-medium text-primary block">{d.name}</span>
                                <span className="text-xs text-slate-gray">{d.specialty}</span>
                              </div>
                            </div>
                          </label>
                        ))}
                      </div>
                      <div className="mt-8 flex justify-between">
                        <Button type="button" variant="ghost" onClick={() => setStep(1)}>Back</Button>
                        <Button type="button" onClick={() => setStep(3)}>Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                      <h3 className="text-xl font-bold text-primary mb-4">3. Your Details</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-primary mb-1">Full Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent" required />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-primary mb-1">Phone</label>
                            <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent" required />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-primary mb-1">Email</label>
                          <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent" required />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-primary mb-1">Preferred Date</label>
                            <input type="date" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent" required />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-primary mb-1">Preferred Time</label>
                            <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent bg-white" required>
                              <option value="">Select time</option>
                              <option>Morning (9am - 12pm)</option>
                              <option>Afternoon (12pm - 4pm)</option>
                              <option>Evening (4pm - 7pm)</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-primary mb-1">Additional Notes</label>
                          <textarea rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent" placeholder="Any specific concerns?"></textarea>
                        </div>
                        
                        <p className="text-xs text-slate-gray">
                          Your information will only be used to respond to your inquiry or appointment request.
                        </p>
                      </div>
                      <div className="mt-8 flex justify-between">
                        <Button type="button" variant="ghost" onClick={() => setStep(2)}>Back</Button>
                        <Button type="submit" disabled={isSubmitting}>
                          {isSubmitting ? 'Submitting...' : 'Confirm Request'}
                        </Button>
                      </div>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function Contact() {
  return (
    <Section bg="white" id="contact">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <SectionTitle 
              title="We're Here to Help"
              subtitle="Have a question or need to get in touch? Reach out to our friendly team."
              centered={false}
            />
            
            <div className="space-y-8 mt-10">
              <div className="flex">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent mr-6 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Phone</h4>
                  <a href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`} className="text-slate-gray hover:text-accent transition-colors text-lg">{config.phone}</a>
                </div>
              </div>
              
              <div className="flex">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] mr-6 flex-shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">WhatsApp</h4>
                  <a href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noreferrer" className="text-slate-gray hover:text-[#25D366] transition-colors text-lg">Message Us</a>
                </div>
              </div>
              
              <div className="flex">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent mr-6 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Email</h4>
                  <a href={`mailto:${config.email}`} className="text-slate-gray hover:text-accent transition-colors text-lg">{config.email}</a>
                </div>
              </div>
              
              <div className="flex">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent mr-6 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Address</h4>
                  <p className="text-slate-gray text-lg">{config.address}<br/>{config.city}, {config.area}</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent mr-6 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Opening Hours</h4>
                  <ul className="text-slate-gray space-y-1 text-lg">
                    <li className="flex justify-between w-64"><span>Mon - Fri:</span> <span>{config.openingHours.weekdays}</span></li>
                    <li className="flex justify-between w-64"><span>Saturday:</span> <span>{config.openingHours.saturday}</span></li>
                    <li className="flex justify-between w-64"><span>Sunday:</span> <span>{config.openingHours.sunday}</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 h-fit">
            <h3 className="text-2xl font-bold text-primary mb-6">Send a Message</h3>
            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-primary mb-1">Full Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-1">Phone</label>
                <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-1">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-1">Reason for Contact</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent bg-white">
                  <option>General Inquiry</option>
                  <option>Appointment Question</option>
                  <option>Pricing / Insurance</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent" required></textarea>
              </div>
              <Button type="submit" fullWidth size="lg">Send Message</Button>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function Map() {
  return (
    <Section bg="secondary" className="py-0 md:py-0 p-0 overflow-hidden">
      <div className="w-full h-[400px] md:h-[500px] bg-gray-200 relative">
        {/* Placeholder for embedded Google Map */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 p-8 text-center">
          <MapPin className="w-12 h-12 text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-slate-500 mb-2">Interactive Map Placeholder</h3>
          <p className="text-slate-400 max-w-md mx-auto mb-6">
            This space is reserved for a Google Maps iframe embed pointing to {config.address}, {config.city}.
          </p>
          <Button variant="outline">Get Directions</Button>
        </div>
      </div>
    </Section>
  );
}

export function Blog() {
  return (
    <Section bg="white">
      <Container>
        <SectionTitle 
          title="Dental Health Insights" 
          subtitle="Expert advice and tips for maintaining a beautiful, healthy smile."
          centered 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <article key={post.id} className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-xs text-slate-gray font-medium uppercase tracking-wider mb-3">
                  <span className="text-accent">{post.category}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-gray mb-6 flex-grow line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-sm font-bold text-primary mt-auto">
                  Read More <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

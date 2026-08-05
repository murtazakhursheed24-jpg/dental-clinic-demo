import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Calendar } from 'lucide-react';
import { Button, Container } from './ui';
import { config } from '../data/config';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'Doctors', href: '#doctors' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-sm py-3' : 'bg-white/95 backdrop-blur-sm py-5'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          <a href="#home" className="text-2xl font-bold tracking-tight text-primary">
            {config.clinicName.split(' ')[0]}<span className="text-accent">{config.clinicName.split(' ')[1]}</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-bold text-slate-500 hover:text-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <a href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`} className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary text-primary hover:bg-accent hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
            </a>
            <Button onClick={() => {
              const el = document.querySelector('#booking');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}>Book an Appointment</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden fixed inset-0 top-[60px] bg-white z-40 transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full p-6">
          <nav className="flex flex-col space-y-6 flex-grow">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-2xl font-display font-medium text-primary"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="mt-auto space-y-4 pb-20">
            <Button fullWidth size="lg" onClick={() => {
              setMobileMenuOpen(false);
              document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
            }}>Book an Appointment</Button>
            <Button variant="outline" fullWidth size="lg" onClick={() => {
              window.location.href = `tel:${config.phone.replace(/[^0-9+]/g, '')}`;
            }}>Call {config.phone}</Button>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-24 md:pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="text-2xl font-display font-semibold mb-4">
              {config.clinicName.split(' ')[0]}<span className="text-accent">{config.clinicName.split(' ')[1]}</span>
            </div>
            <p className="text-white/70 mb-6">
              {config.tagline}
            </p>
            <div className="flex space-x-4">
              {Object.entries(config.socialLinks).map(([platform, link]) => (
                <a key={platform} href={link} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                  <span className="sr-only">{platform}</span>
                  <div className="w-4 h-4 bg-current" style={{ maskImage: `url(https://unpkg.com/lucide-static@0.292.0/icons/${platform}.svg)`, maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center', backgroundColor: 'currentColor' }} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-medium text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'Treatments', 'Doctors', 'About', 'Reviews', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/70 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-medium text-lg mb-6">Treatments</h3>
            <ul className="space-y-3">
              {['General Dentistry', 'Cosmetic Dentistry', 'Dental Implants', 'Orthodontics', 'Pediatric Dentistry'].map(link => (
                <li key={link}>
                  <a href="#treatments" className="text-white/70 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-medium text-lg mb-6">Contact</h3>
            <ul className="space-y-4 text-white/70">
              <li className="flex items-start">
                <span className="mt-1 mr-3 text-accent font-bold">A</span>
                <span>{config.address}<br/>{config.city}, {config.area}</span>
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-accent font-bold">P</span>
                <a href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white">{config.phone}</a>
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-accent font-bold">E</span>
                <a href={`mailto:${config.email}`} className="hover:text-white">{config.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-white/50">
          <p>© {new Date().getFullYear()} {config.clinicName}. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export function FloatingActions() {
  const whatsappUrl = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent('Hello Lumina Dental, I would like to book a dental appointment.')}`;

  return (
    <>
      {/* Floating WhatsApp Button (Desktop) */}
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full items-center justify-center shadow-lg hover:-translate-y-1 transition-transform"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* Mobile Bottom Sticky Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 px-4 py-3 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] flex justify-between gap-3">
        <a 
          href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
          className="flex-1 flex items-center justify-center py-2 px-3 rounded-xl bg-secondary text-primary font-medium text-sm"
        >
          <Phone className="w-4 h-4 mr-2" />
          Call
        </a>
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center py-2 px-3 rounded-xl bg-[#25D366]/10 text-[#25D366] font-medium text-sm"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          WhatsApp
        </a>
        <a 
          href="#booking"
          className="flex-1 flex items-center justify-center py-2 px-3 rounded-xl bg-accent text-white font-medium text-sm"
        >
          <Calendar className="w-4 h-4 mr-2" />
          Book
        </a>
      </div>
    </>
  );
}

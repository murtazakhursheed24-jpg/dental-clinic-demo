import { AppConfig, Treatment, Doctor, Review, BeforeAfter, BlogPost } from '../types';

export const config: AppConfig = {
  clinicName: 'Lumina Dental',
  tagline: 'Confident Smiles. Exceptional Care.',
  phone: '+1 (555) 123-4567',
  whatsapp: '15551234567',
  email: 'hello@luminadental.com',
  address: '123 Premium Medical Blvd, Suite 400',
  city: 'Beverly Hills',
  area: 'Westside',
  openingHours: {
    weekdays: '9:00 AM – 7:00 PM',
    saturday: '10:00 AM – 4:00 PM',
    sunday: 'Closed',
  },
  socialLinks: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
  },
  stats: {
    yearsExperience: 15,
    happyPatients: 2000,
    treatments: 25000,
    rating: 4.9,
  }
};

export const treatments: Treatment[] = [
  {
    id: 'general-dentistry',
    name: 'General Dentistry',
    shortDescription: 'Routine exams, cleanings, fillings and preventive care.',
    fullDescription: 'Comprehensive dental exams, professional cleanings, and preventive treatments to maintain your oral health for a lifetime.',
    icon: 'Stethoscope'
  },
  {
    id: 'teeth-whitening',
    name: 'Teeth Whitening',
    shortDescription: 'Professional whitening for a brighter, more confident smile.',
    fullDescription: 'Advanced whitening treatments that safely and effectively brighten your teeth by several shades in just one visit.',
    icon: 'Sparkles'
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    shortDescription: 'Natural-looking solutions for missing teeth.',
    fullDescription: 'Permanent, natural-looking replacements for missing teeth that restore full function and aesthetics to your smile.',
    icon: 'Activity'
  },
  {
    id: 'veneers',
    name: 'Veneers',
    shortDescription: 'Transform your smile with custom-designed veneers.',
    fullDescription: 'Ultra-thin, custom-made porcelain shells bonded to the front of your teeth to instantly perfect their shape and color.',
    icon: 'Smile'
  },
  {
    id: 'orthodontics',
    name: 'Orthodontics',
    shortDescription: 'Modern solutions for straighter teeth.',
    fullDescription: 'Clear aligners and modern orthodontic options to discreetly and comfortably straighten your smile.',
    icon: 'ShieldCheck'
  },
  {
    id: 'root-canal',
    name: 'Root Canal Treatment',
    shortDescription: 'Comfort-focused treatment to preserve damaged teeth.',
    fullDescription: 'Pain-free, advanced endodontic therapy to save infected teeth and eliminate dental pain immediately.',
    icon: 'ShieldAlert'
  },
  {
    id: 'pediatric',
    name: 'Pediatric Dentistry',
    shortDescription: 'Gentle, friendly dental care for children.',
    fullDescription: 'Specialized, compassionate dental care designed to make children feel safe, comfortable, and excited about oral hygiene.',
    icon: 'Baby'
  },
  {
    id: 'emergency',
    name: 'Emergency Dentistry',
    shortDescription: 'Prompt care when unexpected dental problems occur.',
    fullDescription: 'Immediate, same-day attention for toothaches, broken teeth, and other urgent dental crises.',
    icon: 'PhoneCall'
  }
];

export const doctors: Doctor[] = [
  {
    id: 'dr-olivia-carter',
    name: 'Dr. Olivia Carter',
    specialty: 'Lead Dentist',
    yearsOfExperience: 15,
    shortDescription: 'Cosmetic & General Dentistry',
    biography: 'Dr. Carter is a renowned cosmetic dentist dedicated to helping patients achieve their dream smiles through minimally invasive techniques and personalized care.',
    qualifications: ['DDS, UCLA School of Dentistry', 'Member of American Academy of Cosmetic Dentistry'],
    expertise: ['Smile Makeovers', 'Porcelain Veneers', 'Full Mouth Rehabilitation'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600&h=800'
  },
  {
    id: 'dr-daniel-morgan',
    name: 'Dr. Daniel Morgan',
    specialty: 'Dental Implant Specialist',
    yearsOfExperience: 12,
    shortDescription: 'Implantology & Oral Surgery',
    biography: 'Dr. Morgan specializes in advanced implant dentistry and oral surgery, utilizing state-of-the-art 3D imaging to ensure precise, comfortable, and long-lasting results.',
    qualifications: ['DMD, Harvard School of Dental Medicine', 'Fellow of International Congress of Oral Implantologists'],
    expertise: ['Dental Implants', 'Bone Grafting', 'Wisdom Teeth Extraction'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600&h=800'
  },
  {
    id: 'dr-sophia-williams',
    name: 'Dr. Sophia Williams',
    specialty: 'Orthodontist',
    yearsOfExperience: 10,
    shortDescription: 'Modern Orthodontics',
    biography: 'Dr. Williams is passionate about aligning smiles discreetly and efficiently. She specializes in modern clear aligner therapy for both adults and teenagers.',
    qualifications: ['DDS, NYU College of Dentistry', 'Specialty Certificate in Orthodontics'],
    expertise: ['Clear Aligners', 'Adult Orthodontics', 'Early Interceptive Treatment'],
    image: 'https://images.unsplash.com/photo-1594824436951-7f12bc41553a?auto=format&fit=crop&q=80&w=600&h=800'
  },
  {
    id: 'dr-james-anderson',
    name: 'Dr. James Anderson',
    specialty: 'Pediatric Dentist',
    yearsOfExperience: 8,
    shortDescription: 'Children\'s Dentistry',
    biography: 'Known for his gentle approach, Dr. Anderson creates a fun, anxiety-free environment for children, establishing a foundation for a lifetime of healthy smiles.',
    qualifications: ['DMD, University of Pennsylvania', 'Board Certified Pediatric Dentist'],
    expertise: ['Preventive Care', 'Behavior Management', 'Special Needs Dentistry'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600&h=800'
  }
];

export const reviews: Review[] = [
  {
    id: '1',
    patientName: 'Sarah Mitchell',
    rating: 5,
    text: 'The entire experience was professional and comfortable. The team explained every step clearly, and I finally feel confident about my smile.',
    location: 'Beverly Hills'
  },
  {
    id: '2',
    patientName: 'Michael Reynolds',
    rating: 5,
    text: 'I\'ve always had dental anxiety, but Dr. Carter and her team completely changed that. The clinic feels like a spa, and the care is exceptional.',
    location: 'Westside'
  },
  {
    id: '3',
    patientName: 'Emily Davis',
    rating: 5,
    text: 'Got my veneers done here and the results are unbelievable. They look so natural. Highly recommend Lumina Dental to anyone looking for premium care.',
    location: 'Downtown'
  },
  {
    id: '4',
    patientName: 'James Wilson',
    rating: 5,
    text: 'State-of-the-art facility with incredibly skilled professionals. My implant procedure was painless and the recovery was much faster than I expected.',
    location: 'Beverly Hills'
  },
  {
    id: '5',
    patientName: 'Jessica Thompson',
    rating: 5,
    text: 'Brought my 5-year-old for his first checkup with Dr. Anderson. He was so patient and made it fun! My son actually asked when we can go back.',
    location: 'Westside'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'How Often Should You Visit the Dentist?',
    category: 'Preventive Care',
    date: 'Oct 15, 2026',
    readTime: '4 min read',
    excerpt: 'Discover why bi-annual dental visits are crucial for maintaining your oral health and catching potential issues early.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800&h=500'
  },
  {
    id: '2',
    title: '5 Habits That Can Protect Your Smile',
    category: 'Daily Care',
    date: 'Nov 02, 2026',
    readTime: '5 min read',
    excerpt: 'Simple daily routines you can adopt today to ensure your teeth remain strong, healthy, and beautifully white.',
    image: 'https://images.unsplash.com/photo-1529153859663-c350616854b7?auto=format&fit=crop&q=80&w=800&h=500'
  },
  {
    id: '3',
    title: 'What to Know Before Teeth Whitening',
    category: 'Cosmetic',
    date: 'Nov 18, 2026',
    readTime: '6 min read',
    excerpt: 'Considering a brighter smile? Here is everything you need to know about professional teeth whitening treatments.',
    image: 'https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?auto=format&fit=crop&q=80&w=800&h=500'
  }
];

export const beforeAfterCases: BeforeAfter[] = [
  {
    id: '1',
    category: 'Veneers',
    treatmentName: 'Porcelain Veneers',
    beforeImage: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&q=80&w=600&h=400',
    afterImage: 'https://images.unsplash.com/photo-1590623308779-1bf452b490d1?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: '2',
    category: 'Whitening',
    treatmentName: 'Professional Whitening',
    beforeImage: 'https://images.unsplash.com/photo-1574345383569-450f38b25134?auto=format&fit=crop&q=80&w=600&h=400', 
    afterImage: 'https://images.unsplash.com/photo-1582560469781-1965b92a4e21?auto=format&fit=crop&q=80&w=600&h=400'
  }
];

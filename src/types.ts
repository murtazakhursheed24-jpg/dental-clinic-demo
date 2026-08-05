export interface Treatment {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  yearsOfExperience: number;
  shortDescription: string;
  biography: string;
  qualifications: string[];
  expertise: string[];
  image: string;
}

export interface Review {
  id: string;
  patientName: string;
  rating: number;
  text: string;
  image?: string;
  location?: string;
}

export interface BeforeAfter {
  id: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  treatmentName: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export interface AppConfig {
  clinicName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  area: string;
  openingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
  stats: {
    yearsExperience: number;
    happyPatients: number;
    treatments: number;
    rating: number;
  };
}

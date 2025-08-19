export interface Doctor {
  id: number;
  name: string;
  title: string;
  specializations: string[];
  experience: string;
  status: string;
  phone: string;
  email: string;
  bio: string;
  qualifications: string[];
  languages: string[];
  profileImage: string;
  licenseNumber: string;
  room: string;
  consultationFee: number;
  joinDate: string;
  emergencyContact: string;
  totalAppointments: number;
  patientRating: number;
  // Login credentials
  username: string;
  password: string;
  availability?: {
    [key: string]: {
      start: string;
      end: string;
      available: boolean;
    };
  };
}

export interface Service {
  id: number;
  name: string;
  description: string;
  category: string;
  duration: string;
  price: number;
  isActive: boolean;
  image: string;
  features: string[];
  availability: string;
  requiredPreparation?: string;
  followUpRequired: boolean;
}

export interface Appointment {
  id: number;
  patient: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  patientDOB: string;
  patientAddress: string;
  patientAllergies: string;
  patientSymptoms: string;
  patientPharmacy: string;
  doctor: string;
  doctorId: number;
  date: string;
  time: string;
  type: string;
  status: string;
  duration: number;
  notes: string;
  reason: string;
  createdDate: string;
  createdBy: string;
}

export interface TimeSlot {
  id: string;
  time: string; // Format: "HH:MM"
  isActive: boolean;
  isCustom?: boolean; // True if added by user, false if predefined
}

export interface SlotAvailability {
  slot: string; // 'Morning', 'Afternoon', 'Evening'
  isActive: boolean;
  timeSlots: TimeSlot[]; // Individual time slots with toggle capability
}

export interface DateAvailability {
  date: string; // YYYY-MM-DD format
  isAvailable: boolean;
  slots: SlotAvailability[];
  notes?: string;
}

export interface AppointmentType {
  id: number;
  doctorId: number;
  doctorName: string;
  serviceName: string;
  description: string;
  duration: number;
  fee: number;
  category: string;
  isActive: boolean;
  availableSlots: string[]; // Keep for backward compatibility
  preparationRequired: boolean;
  followUpIncluded: boolean;
  createdDate: string;
  lastUpdated: string;
  // Enhanced availability system
  availabilityType: 'general' | 'date-specific'; // 'general' for all days, 'date-specific' for specific dates
  dateAvailability?: DateAvailability[]; // For date-specific availability
  recurringAvailability?: {
    dayOfWeek: number[]; // 0-6 (Sunday-Saturday)
    slots: SlotAvailability[];
  }; // For recurring weekly availability
}

export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishDate: string;
  status: string;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
  readTime: string;
  views: number;
}

export interface TickerItem {
  id: number;
  message: string;
  priority: string;
  isActive: boolean;
  views: number;
  createdDate: string;
  link?: string;
  expiryDate?: string;
}

export interface TickerSettings {
  speed: number;
  pauseOnHover: boolean;
  showPriorityIcon: boolean;
  emergencyFlash: boolean;
}

export interface BrandingAsset {
  url: string;
  alt: string;
  uploadDate: string;
}

export interface Banner {
  id: number;
  name: string;
  url: string;
  alt: string;
  uploadDate: string;
  isActive: boolean;
}

export interface BrandingAssets {
  logo: BrandingAsset;
  favicon: BrandingAsset;
  heroBanners: Banner[];
  aboutBanners: Banner[];
  servicesBanners: Banner[];
  contactBanners: Banner[];
}

export interface LegalDocumentSection {
  id: number;
  heading: string;
  content: string;
}

export interface LegalDocument {
  id: number;
  type: 'privacyPolicy' | 'termsOfService' | 'cookiePolicy' | 'gdprNotice';
  title: string;
  lastUpdated: string;
  version: string;
  isActive: boolean;
  sections: LegalDocumentSection[];
}

export interface LegalDocuments {
  privacyPolicy: LegalDocument;
  termsOfService: LegalDocument;
  cookiePolicy: LegalDocument;
  gdprNotice: LegalDocument;
}

export interface SiteContent {
  practiceName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  phone: string;
  email: string;
  address: string;
  openingHours: {
    [key: string]: string;
  };
}

export interface NewDoctorForm {
  name: string;
  title: string;
  specializations: string[];
  experience: string;
  status: string;
  phone: string;
  email: string;
  bio: string;
  qualifications: string[];
  languages: string[];
  availability: {
    [key: string]: {
      start: string;
      end: string;
      available: boolean;
    };
  };
  profileImage: string;
  licenseNumber: string;
  emergencyContact: string;
  joinDate: string;
  room: string;
  consultationFee: number;
  // Login credentials
  username: string;
  password: string;
  confirmPassword: string;
}

export interface NewAppointmentForm {
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientDOB: string;
  patientAddress: string;
  patientAllergies: string;
  patientSymptoms: string;
  patientPharmacy: string;
  doctorId: number;
  date: string;
  time: string;
  type: string;
  duration: number;
  reason: string;
  notes: string;
}

export interface AdminPanelProps {
  doctors: Doctor[];
  setDoctors: (doctors: Doctor[]) => void;
  appointments: Appointment[];
  setAppointments: (appointments: Appointment[]) => void;
  appointmentTypes: AppointmentType[];
  setAppointmentTypes: (appointmentTypes: AppointmentType[]) => void;
  brandingAssets: BrandingAssets;
  setBrandingAssets: (assets: BrandingAssets) => void;
  legalDocuments: LegalDocuments;
  setLegalDocuments: (documents: LegalDocuments) => void;
  services: Service[];
  setServices: (services: Service[]) => void;
  newsArticles: NewsArticle[];
  setNewsArticles: (articles: NewsArticle[]) => void;
  tickerItems: TickerItem[];
  setTickerItems: (items: TickerItem[]) => void;
  tickerSettings: TickerSettings;
  setTickerSettings: (settings: TickerSettings) => void;
  siteContent: SiteContent;
  setSiteContent: (content: SiteContent) => void;
  onLogout: () => void;
}
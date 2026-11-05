export interface HeroContent {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  ctaPortfolio: string;
  ctaBooking: string;
  heroImage?: string;
}

export interface SocialLink {
  id: string;
  name: string;
  handle: string;
  desc: string;
  url: string;
  color: string;
  enabled?: boolean;
}

export interface SiteSettings {
  studioName: string;
  studioExtension: string;
  tagline: string;
  country: string;
  city: string;
  neighborhood: string;
  address: string;
  mapsEmbedUrl: string;
  mapsExternalUrl: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  workingHours: string;
  hero: HeroContent;
  socialLinks: SocialLink[];
}

export interface StyleCategory {
  id: string;
  name: string;
  subtitle?: string;
  tag?: string;
  image: string;
  fallback?: string;
  description?: string;
  multiplier: number;
}

export interface ProjectData {
  id: string;
  number: string;
  name: string;
  style?: string;
  category?: string;
  year: string;
  sessions: string;
  techniques?: string[];
  description: string;
  col1Img1?: string;
  col1Img2?: string;
  col2Img: string;
  secondaryImages?: string[];
}

export interface CalculatorSize {
  id: string;
  label: string;
  desc: string;
  baseMin: number;
  baseMax: number;
  time: string;
  sessions: string;
}

export interface CalculatorPlacement {
  id: string;
  label: string;
  multiplier: number;
  description?: string;
}

export interface CalculatorColorMode {
  id: string;
  label: string;
  multiplier: number;
}

export interface CalculatorConfig {
  currency: string;
  currencySymbol: string;
  sizes: CalculatorSize[];
  placements: CalculatorPlacement[];
  colorModes: CalculatorColorMode[];
}

export type TicketStatus = 'Pendiente' | 'Confirmada' | 'Reagendada' | 'Completada' | 'Cancelada';

export interface Ticket {
  id: string;
  createdAt: string;
  updatedAt: string;
  clientName: string;
  clientLastName: string;
  email: string;
  phone: string;
  preferredDate: string; // YYYY-MM-DD
  preferredDateDisplay?: string; // Formato legible en español
  preferredTime: string;
  style: string;
  size: string;
  placement: string;
  estimatedPriceCLP: string;
  message: string;
  status: TicketStatus;
  bookedSlotKey?: string | null;
  confirmedAt?: string;
  notes?: string;
  inTrash?: boolean;
  deletedAt?: string;
}

export interface Lead {
  id: string;
  createdAt: string;
  email: string;
  name?: string;
  phone?: string;
  source: string;
  subscribedPromotions: boolean;
  interest?: string;
  notes?: string;
}

export interface PublicContentResponse {
  siteSettings: SiteSettings;
  styles: StyleCategory[];
  projects: ProjectData[];
  calculator: CalculatorConfig;
  bookedSlots: string[];
  availableHours: string[];
}

export interface AdminDataResponse extends PublicContentResponse {
  tickets: Ticket[];
  trashTickets: Ticket[];
  leads: Lead[];
}

export interface QuoteDetails {
  size: string;
  style: string;
  placement: string;
  colorMode: string;
  priceRange: string;
  estimatedHours: string;
  sessions: string;
}

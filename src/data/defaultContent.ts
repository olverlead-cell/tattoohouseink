/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StyleCategory {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  image: string;
  fallback: string;
  description: string;
  multiplier: number;
}

export interface ProjectData {
  number: string;
  name: string;
  category: string;
  style?: string;
  year: string;
  sessions: string;
  techniques: string[];
  description: string;
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
  isVideoPreview?: boolean;
}

export interface SizeOption {
  id: string;
  label: string;
  desc: string;
  baseMin: number;
  baseMax: number;
  time: string;
  sessions: string;
}

export interface PlacementOption {
  id: string;
  label: string;
  multiplier: number;
}

export interface ColorOption {
  id: string;
  label: string;
  multiplier: number;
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

export interface StudioInfo {
  name: string;
  tagline: string;
  artist: string;
  city: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  mapEmbedUrl: string;
  currency: string;
}

export interface CMSContentData {
  studio: StudioInfo;
  hero: {
    eyebrow: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
  };
  styles: StyleCategory[];
  projects: ProjectData[];
  calculator: {
    sizes: SizeOption[];
    placements: PlacementOption[];
    colors: ColorOption[];
    baseRatePerCm: number;
    minimumPrice: number;
  };
  socialLinks: SocialLink[];
}

export const DEFAULT_STYLES: StyleCategory[] = [
  {
    id: 'blackwork',
    name: 'Blackwork',
    subtitle: 'Contraste Sólido & Dark Art',
    tag: 'Blackwork',
    multiplier: 1.1,
    image: '/assets/aistudio/595750d1e2459099c2c56aa236bad596_7fc1cf57.jpg',
    fallback: '/assets/aistudio/595750d1e2459099c2c56aa236bad596_7fc1cf57.jpg',
    description: 'Bloques negros puros, sombras densas y diseño gráfico de alto impacto visual.',
  },
  {
    id: 'fineline',
    name: 'Fine Line',
    subtitle: 'Líneas Fluidas & Minimalistas',
    tag: 'Fine Line',
    multiplier: 1.0,
    image: '/assets/aistudio/ef2cf887a846dc26af8c2455100e3ebc_cb622cff.jpg',
    fallback: '/assets/aistudio/ef2cf887a846dc26af8c2455100e3ebc_cb622cff.jpg',
    description: 'Trazos finos, curvas orgánicas y adaptabilidad anatómica elegante sobre la piel.',
  },
  {
    id: 'blackout',
    name: 'Blackout',
    subtitle: 'Relleno Negro Total & Transición',
    tag: 'Blackout',
    multiplier: 1.15,
    image: '/assets/aistudio/cd1d749d977d3be4481a33b25570dfa8_c72bcec9.jpg',
    fallback: '/assets/aistudio/cd1d749d977d3be4481a33b25570dfa8_c72bcec9.jpg',
    description: 'Cobertura profunda de tinta negra sólida con bordes desgarrados y contraste extremo.',
  },
  {
    id: 'neotradicional',
    name: 'Neotradicional',
    subtitle: 'Volumen Moderno & Color Vibrante',
    tag: 'Neo-Trad',
    multiplier: 1.2,
    image: '/assets/aistudio/32f2c0edf0314d22cf81f40ac53bb980_65e4aa15.jpg',
    fallback: '/assets/aistudio/32f2c0edf0314d22cf81f40ac53bb980_65e4aa15.jpg',
    description: 'Líneas estructuradas, degradados llamativos y paletas cromáticas vivas con gran saturación.',
  },
  {
    id: 'japones',
    name: 'Japonés',
    subtitle: 'Crisantemos Kiku & Wabori',
    tag: 'Irezumi',
    multiplier: 1.2,
    image: '/assets/aistudio/c2a2721e2d7483cb4a4914153a21c5e6_480f8dd8.jpg',
    fallback: '/assets/aistudio/c2a2721e2d7483cb4a4914153a21c5e6_480f8dd8.jpg',
    description: 'Motivos tradicionales japoneses como flores de crisantemo y fondos mikiri oscuros.',
  },
  {
    id: 'anime',
    name: 'Anime',
    subtitle: 'Entintado Manga & Ilustración',
    tag: 'Manga Art',
    multiplier: 1.15,
    image: '/assets/aistudio/063e0f4b4bd3e0fb81406683a8e2c5a7_9383597b.jpg',
    fallback: '/assets/aistudio/063e0f4b4bd3e0fb81406683a8e2c5a7_9383597b.jpg',
    description: 'Personajes icónicos del manga y anime con fidelidad artística, trazo dinámico y sombreado brush.',
  },
];

export const DEFAULT_PROJECTS: ProjectData[] = [
  {
    number: '01',
    name: 'Máscara Hannya Tradicional',
    category: 'Antebrazo / Japonés Irezumi',
    year: '2026',
    sessions: '1 sesión (5 hrs)',
    techniques: ['Wabori Shading', 'Bokashi', 'Negro Carbón', 'Alto Contraste'],
    description:
      'Composición de máscara Hannya japonesa con expresión feroz, cuernos marfil, colmillos afilados y olas mikiri en escala de grises con sombras profundas sobre antebrazo.',
    col1Img1: '/assets/aistudio/SaveClip.App_670268977_799471736134555_619483359420252524_n_b4077ae7.jpg',
    col1Img2: '/assets/aistudio/SaveClip.App_670268977_799471736134555_619483359420252524_n_b4077ae7.jpg',
    col2Img: '/assets/aistudio/SaveClip.App_670268977_799471736134555_619483359420252524_n_b4077ae7.jpg',
    isVideoPreview: false,
  },
  {
    number: '02',
    name: 'Composición Tribal Polinesia',
    category: 'Hombro & Brazo / Blackwork Tribal',
    year: '2026',
    sessions: '2 sesiones (8 hrs)',
    techniques: ['Blackwork Sólido', 'Curvaturas Anatómicas', 'Patrones Marquesanos', 'Flujo Muscular'],
    description:
      'Diseño maorí y polinesio personalizado adaptado a la musculatura del deltoides y bíceps, con espirales Koru, bandas geométricas y relleno negro denso de máxima definición.',
    col1Img1: '/assets/aistudio/SaveClip.App_670550821_1000719589122033_1864213787770921446_n_59c9ceec.jpg',
    col1Img2: '/assets/aistudio/SaveClip.App_670550821_1000719589122033_1864213787770921446_n_59c9ceec.jpg',
    col2Img: '/assets/aistudio/SaveClip.App_670550821_1000719589122033_1864213787770921446_n_59c9ceec.jpg',
    isVideoPreview: false,
  },
  {
    number: '03',
    name: 'Mariposas Monarca en Mano & Dedos',
    category: 'Mano & Dedos / Fine Line Microrealismo',
    year: '2026',
    sessions: '1 sesión (3 hrs)',
    techniques: ['Aguja 1RL Single-Needle', 'Microrealismo', 'Puntillismo Suave', 'Línea Ultra Fina'],
    description:
      'Vuelo de mariposas monarca en degradé anatómico desde la muñeca hasta los dedos, ejecutado con técnica de microaguja single-needle y sombras translúcidas de alta precisión.',
    col1Img1: '/assets/aistudio/SaveClip.App_703546423_18392378584093404_7052189647742190625_n_7d2ce8b7.jpg',
    col1Img2: '/assets/aistudio/SaveClip.App_703546423_18392378584093404_7052189647742190625_n_7d2ce8b7.jpg',
    col2Img: '/assets/aistudio/SaveClip.App_703546423_18392378584093404_7052189647742190625_n_7d2ce8b7.jpg',
    isVideoPreview: false,
  },
  {
    number: '04',
    name: 'Mariposa Azul & Forget-me-not',
    category: 'Antebrazo / Full Color Vibrante',
    year: '2026',
    sessions: '1 sesión (4 hrs)',
    techniques: ['Saturación Cromática', 'Azul Cobalto y Cyan', 'Detalle Botánico', 'Pigmentos Veganos'],
    description:
      'Composición floral y mariposa en tonos azul cerúleo y cobalto brillante fundiéndose con ramillete de flores nomeolvides y toques amarillos vivos en el centro.',
    col1Img1: '/assets/aistudio/SaveClip.App_702611918_18392378845093404_6785131418747076881_n_9a5fa40e.jpg',
    col1Img2: '/assets/aistudio/SaveClip.App_702611918_18392378845093404_6785131418747076881_n_9a5fa40e.jpg',
    col2Img: '/assets/aistudio/SaveClip.App_702611918_18392378845093404_6785131418747076881_n_9a5fa40e.jpg',
    isVideoPreview: false,
  },
  {
    number: '05',
    name: 'Nezuko Kamado • Demon Slayer',
    category: 'Brazo & Hombro / Anime & Manga',
    year: '2026',
    sessions: '1 sesión (6 hrs)',
    techniques: ['Entintado Manga Japonés', 'Llamas de Sangre', 'Rojos Profundos', 'Línea Bold & Fine'],
    description:
      'Retrato a escala de Nezuko Kamado en su transformación demoníaca con bozal de bambú, cuerno encendido, ojos carmesí intensos y estelas de fuego envolventes.',
    col1Img1: '/assets/aistudio/SaveClip.App_611222579_17974899923966503_4841562342840111975_n_c87017fa.jpg',
    col1Img2: '/assets/aistudio/SaveClip.App_611222579_17974899923966503_4841562342840111975_n_c87017fa.jpg',
    col2Img: '/assets/aistudio/SaveClip.App_611222579_17974899923966503_4841562342840111975_n_c87017fa.jpg',
    isVideoPreview: false,
  },
];

export const DEFAULT_SIZES: SizeOption[] = [
  { id: 'small', label: 'Pequeño', desc: '< 5 cm', baseMin: 45000, baseMax: 85000, time: '1-2 hrs', sessions: '1 sesión' },
  { id: 'medium', label: 'Mediano', desc: '5 - 15 cm', baseMin: 90000, baseMax: 190000, time: '2-4 hrs', sessions: '1 sesión' },
  { id: 'large', label: 'Grande', desc: '15 - 30 cm', baseMin: 220000, baseMax: 460000, time: '5-8 hrs', sessions: '1-2 sesiones' },
  { id: 'xlarge', label: 'Manga / Espalda', desc: 'Pieza Completa', baseMin: 550000, baseMax: 1300000, time: '15-25 hrs', sessions: '3-5 sesiones' },
];

export const DEFAULT_PLACEMENTS: PlacementOption[] = [
  { id: 'arm_leg', label: 'Brazo / Pierna', multiplier: 1.0 },
  { id: 'chest_back', label: 'Pecho / Espalda', multiplier: 1.15 },
  { id: 'neck_hand', label: 'Cuello / Mano', multiplier: 1.25 },
  { id: 'complex', label: 'Costillas / Dedos', multiplier: 1.35 },
];

export const DEFAULT_COLORS: ColorOption[] = [
  { id: 'bw', label: 'Black & Grey (Sombras Puras)', multiplier: 1.0 },
  { id: 'color', label: 'Full Color (Cromático)', multiplier: 1.25 },
];

export const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@tattoohouseinkchile',
    desc: 'Galería de trabajos, flashes y sesiones en vivo',
    url: 'https://www.instagram.com/tattoohouseinkchile',
    color: 'hover:border-pink-500/40',
    enabled: true,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'montoyainthemachine',
    desc: 'Comunidad, proyectos y noticias del estudio',
    url: 'https://www.facebook.com/montoyainthemachine',
    color: 'hover:border-blue-500/40',
    enabled: true,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '+56 9 5629 5010',
    desc: 'Consultas directas, citas y asesoría personalizada',
    url: 'https://wa.me/56956295010',
    color: 'hover:border-emerald-500/40',
    enabled: true,
  },
];

export const DEFAULT_CMS_DATA: CMSContentData = {
  studio: {
    name: 'tattohouseink',
    tagline: 'Estudio Profesional de Tatuajes & Fine Art en Santiago de Chile',
    artist: 'Darian',
    city: 'Santiago, Chile',
    address: 'Avenida Rancagua 0157, Providencia, Santiago, Chile',
    phone: '+56 9 5629 5010',
    whatsapp: '56956295010',
    email: 'contacto@tattohouseink.com',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.3081994228687!2d-70.63373762500862!3d-33.44127609704128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c582f2e21ad5%3A0x5485b02f3660377a!2sRancagua%200105%2C%20Providencia%2C%20Regi%C3%B3n%20Metropolitana%2C%20Chile!5e0!3m2!1ses-419!2sve!4v1793753466243!5m2!1ses-419!2sve',
    currency: '$',
  },
  hero: {
    eyebrow: 'ESTUDIO DE TATUAJES EN SANTIAGO DE CHILE',
    titleMain: 'tattohouseink',
    titleAccent: '',
    subtitle: 'estudio privado con diseños exclusivos en providencia Santiago ,especialista en realismo BlackandGrey y fullcolor',
    primaryCta: 'Explorar Portafolio',
    secondaryCta: 'Cotizar & Agendar',
    heroImage: '/assets/aistudio/SaveClip.App_635143990_18379337440093404_3445523675989425594_n_70506e36.jpg',
  },
  styles: DEFAULT_STYLES,
  projects: DEFAULT_PROJECTS,
  calculator: {
    sizes: DEFAULT_SIZES,
    placements: DEFAULT_PLACEMENTS,
    colors: DEFAULT_COLORS,
    baseRatePerCm: 3000,
    minimumPrice: 45000,
  },
  socialLinks: DEFAULT_SOCIAL_LINKS.filter((s) => s.enabled !== false),
};

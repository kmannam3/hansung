export interface CompanyInfo {
  name: string;
  englishName: string;
  representative: string;
  regNumber: string;
  address: string;
  phone: string;
  email: string;
  copyright: string;
}

export interface MetricCard {
  id: string;
  label: string;
  value: string;
  suffix: string;
  description: string;
}

export type MetricItem = MetricCard;

export interface BusinessCard {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  bullets: string[];
}

export type BusinessItem = BusinessCard;

export interface CapabilityCard {
  id: string;
  title: string;
  category: string;
  description: string;
  items: string[];
  imageUrl: string;
}

export type CapabilityItem = CapabilityCard;

export interface VideoConfig {
  videoUrl: string;
  speed: number;
  sharpness?: number; // contrast multiplier (e.g., 100 to 200%)
  brightness: number; // brightness multiplier (e.g., 20 to 100%)
  saturation: number; // saturation multiplier (e.g., 50 to 150%)
  bgType?: "digital_twin" | "video";
  contrast?: number;
  hue?: number;
  blur?: number;
}

export interface HeroConfig {
  mainTitle: string;
  subTitle: string;
  primaryBtnText: string;
  secondaryBtnText: string;
}

export interface HeroInfo {
  badgeText: string;
  mainTitle: string;
  subTitle: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  backgroundVideoUrl: string;
}

export interface CorporateState {
  company: CompanyInfo;
  metrics: MetricCard[];
  business: BusinessCard[];
  capabilities: CapabilityCard[];
  video: VideoConfig;
  hero: HeroConfig;
}

export interface ClientData {
  company: CompanyInfo & { businessNumber?: string };
  hero: HeroInfo;
  metrics: MetricItem[];
  business: BusinessItem[];
  capabilities: CapabilityItem[];
  intro: {
    heading: string;
    subHeadingHtml: string;
    description1: string;
    description2: string;
    corePrinciplesTitle: string;
    corePrinciples: Array<{
      no: string;
      title: string;
      description: string;
    }>;
  };
  inquiry: {
    heading: string;
    subHeadingHtml: string;
    description: string;
    responseTimeText: string;
    emailLabel: string;
    phoneLabel: string;
    tipsTitle: string;
    tipsDescription: string;
    consentGuide: string;
  };
  footer: {
    description: string;
  };
  notice: {
    bannerText: string;
  };
}

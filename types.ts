export type ModalType = 'enquire' | 'visit' | 'brochure' | 'plans';

export interface ModalState {
  isOpen: boolean;
  type: ModalType;
}

export interface SiteImages {
  hero: string;
  about: string;
  mapPlaceholder: string;
  floor3BHK: string;
  floor4BHK: string;
  gallery: string[];
}

export interface SiteConfig {
  phoneDisplay: string;
  phoneLink: string;
  whatsappLink: string;
  mapLink: string;
  brochureFile: string;
  costSheetFile: string;
  images: SiteImages;
}

export interface Amenity {
  title: string;
  icon: string;
}

export interface ConnectivityPoint {
  time: string;
  place: string;
  icon: string;
  desc: string;
  special?: string;
}

export interface FloorPlan {
  type: string;
  label: string;
  price: string;
  desc: string;
  image: string;
}

export type Category = 
  | 'all' 
  | 'newborn' 
  | 'maternity' 
  | 'kids' 
  | 'family' 
  | 'milestones';

export interface MediaItem {
  id: string;
  url: string;
  alt: string;
  type: 'image' | 'video';
  aspectRatio?: 'portrait' | 'landscape' | 'square' | 'cinematic';
  caption?: string;
}

export interface CameraDetails {
  camera?: string;
  lens?: string;
  aperture?: string;
  lighting?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Category;
  year: string;
  client?: string;
  location?: string;
  coverImage: string;
  description: string;
  editorialText?: string;
  featured: boolean;
  gallery: MediaItem[];
  cameraDetails?: CameraDetails;
  seo: {
    title: string;
    description: string;
    ogImage?: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  featuredImage: string;
}

export interface PhotographerProfile {
  name: string;
  studioName: string;
  title: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  location: string;
  bio: string[];
  statement: string;
  specialties: string[];
}

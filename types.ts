export interface NewsItem {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface VideoItem {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image: string;
  galleryImages: string[]; // Array de imagens para o modal
}

export interface MinistryItem {
  id: number;
  title: string;
  description: string;
  iconImage: string;
  featuredImage: string;
}

export interface PastorItem {
  id: number;
  name: string;
  role: string;
  image: string;
  socials: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
}
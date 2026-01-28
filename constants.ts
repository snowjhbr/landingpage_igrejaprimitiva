import { NewsItem, VideoItem, GalleryItem, MinistryItem, PastorItem } from './types';

export const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    title: "Livro de Salmos: 2 lições essenciais",
    description: "Os Salmos compõem um conjunto de cânticos e orações. A seguir, falaremos sobre 2 lições essenciais que você pode aprender lendo este livro.",
    image: "https://picsum.photos/id/1010/400/300",
    category: "Estudo"
  },
  {
    id: 2,
    title: "Aplicativos para seu estudo ou pregação!",
    description: "A tecnologia pode ser uma grande aliada dos cristãos, especialmente quando o tema são os estudos e as pregações. Confira alguns aplicativos que podem te ajudar!",
    image: "https://picsum.photos/id/366/400/300",
    category: "Tecnologia"
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 1,
    title: "Escola Bíblica",
    description: "Voltado para crianças, com intuito de aprenderem sobre as Escrituras e suas práticas.",
    image: "https://picsum.photos/id/452/400/500",
    galleryImages: [
      "https://picsum.photos/id/452/800/600",
      "https://picsum.photos/id/366/800/600",
      "https://picsum.photos/id/237/800/600",
      "https://picsum.photos/id/10/800/600"
    ]
  },
  {
    id: 2,
    title: "Encontro da Música",
    description: "Este evento traz cantores regionais e nacionais gospel para adorar a Deus com todo louvor.",
    image: "https://picsum.photos/id/453/400/500",
    galleryImages: [
      "https://picsum.photos/id/453/800/600",
      "https://picsum.photos/id/100/800/600",
      "https://picsum.photos/id/129/800/600",
      "https://picsum.photos/id/145/800/600"
    ]
  },
  {
    id: 3,
    title: "Cultos Diários",
    description: "Fotos de nossos cultos onde nos reunimos para adorar a Deus e receber Seus ensinamentos.",
    image: "https://picsum.photos/id/449/400/500",
    galleryImages: [
      "https://picsum.photos/id/449/800/600",
      "https://picsum.photos/id/160/800/600",
      "https://picsum.photos/id/180/800/600",
      "https://picsum.photos/id/190/800/600"
    ]
  },
  {
    id: 4,
    title: "Encontro Jovem",
    description: "Uma geração apaixonada se reunindo para buscar mais da presença de Deus.",
    image: "https://picsum.photos/id/338/400/500",
    galleryImages: [
      "https://picsum.photos/id/338/800/600",
      "https://picsum.photos/id/200/800/600",
      "https://picsum.photos/id/210/800/600",
      "https://picsum.photos/id/220/800/600"
    ]
  }
];

export const MINISTRIES_DATA: MinistryItem[] = [
  {
    id: 1,
    title: "Das Crianças",
    description: "Ajude os pequeninos a conhecer a Cristo por uma linguagem simples e divertida.",
    iconImage: "https://picsum.photos/id/1062/100/100",
    featuredImage: "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Dos Jovens",
    description: "Ensine os jovens a adorar a Deus e a viver na sua presença de forma verdadeira.",
    iconImage: "https://picsum.photos/id/1059/100/100",
    featuredImage: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Das Mulheres",
    description: "Para encorajá-las e ajudá-las a agir com sabedoria em suas jornadas diárias.",
    iconImage: "https://picsum.photos/id/64/100/100",
    featuredImage: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Dos Homens",
    description: "Para ajudá-los a serem bons irmãos, maridos, pais, comprometidos com Cristo.",
    iconImage: "https://picsum.photos/id/91/100/100",
    featuredImage: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Da Família",
    description: "Para uni-los em um só propósito de adorar a Cristo e ter um lar abençoado.",
    iconImage: "https://picsum.photos/id/338/100/100",
    featuredImage: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Da Música",
    description: "Para se conectar a Deus através de lindas canções de adoração e louvor.",
    iconImage: "https://picsum.photos/id/453/100/100",
    featuredImage: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop"
  }
];

export const PASTORS_DATA: PastorItem[] = [
  {
    id: 1,
    name: "Robson Gusmão",
    role: "Pastor Presidente",
    image: "https://picsum.photos/id/996/300/350",
    socials: {}
  },
  {
    id: 2,
    name: "Sandra Duarte",
    role: "Pastora",
    image: "https://picsum.photos/id/338/300/350",
    socials: {}
  },
  {
    id: 3,
    name: "Miguel Abatel",
    role: "Pastor",
    image: "https://picsum.photos/id/1005/300/350",
    socials: {}
  },
  {
    id: 4,
    name: "Eduardo Lima",
    role: "Pastor",
    image: "https://picsum.photos/id/1012/300/350",
    socials: {}
  },
  {
    id: 5,
    name: "Vanda Lúcia",
    role: "Pastora",
    image: "https://picsum.photos/id/65/300/350",
    socials: {}
  },
  {
    id: 6,
    name: "Alexandre José",
    role: "Pastor",
    image: "https://picsum.photos/id/237/300/350",
    socials: {}
  }
];
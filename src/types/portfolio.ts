export type MediaType = "IMAGE" | "CAROUSEL_ALBUM" | "VIDEO";

export interface InstagramMediaChild {
  id: string;
  mediaType: "IMAGE" | "VIDEO";
  mediaUrl: string;
  thumbnailUrl?: string;
}

export interface PortfolioPost {
  id: string;
  mediaType: MediaType;
  mediaUrl: string;
  thumbnailUrl?: string;
  permalink: string;
  caption: string;
  timestamp: string;
  hashtags: string[];
  children?: InstagramMediaChild[];
}

export interface InstagramFeedResult {
  posts: PortfolioPost[];
  source: "meta" | "mock" | "fallback";
  lastSyncedAt: string;
  error?: string;
}

export interface QuoteFormData {
  name: string;
  idea: string;
  placement: string;
  sizeCm: string;
  style?: string;
  notes?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  artist: {
    name: string;
    brandName: string;
    handle: string;
    instagramUrl: string;
    logoUrl: string | null;
    heroImageUrl: string | null;
    heroImageAlt: string;
    specialty: string;
    tagline: string;
    styles: string[];
    city: string;
    state: string;
    fullLocation: string;
    exactAddress: string | null;
    hours: string | null;
    mapEmbedUrl: string | null;
  };
  contact: {
    phoneDisplay: string;
    whatsappDigits: string;
    defaultWhatsappMessage: string;
    email: string;
    extraSocials: SocialLink[];
  };
  navigation: NavItem[];
  notices: string[];
  gallery: {
    initialVisibleCount: number;
    loadMoreStep: number;
    revalidateSeconds: number;
    filterHashtag: string | null;
    includeReels: boolean;
    includeCarousels: boolean;
  };
  features: {
    showAbout: boolean;
    showQuoteForm: boolean;
    showMap: boolean;
  };
  seo: {
    title: string;
    description: string;
    locale: string;
  };
}

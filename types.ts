export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface GroundingMetadata {
  groundingChunks: GroundingChunk[];
  groundingSupports?: any[];
  webSearchQueries?: string[];
}

export interface NewsArticle {
  id: string;
  headline: string;
  source: string;
  category: string;
  summary: string;
  timestamp: Date;
  rawText?: string; // For debugging or fallback
  isBreaking?: boolean;
}

export interface FetchNewsResponse {
  articles: NewsArticle[];
  groundingMetadata: GroundingMetadata | null;
  error?: string;
}

export enum Category {
  ALL = 'All',
  POLITICS = 'Politics',
  BUSINESS = 'Business',
  SPORTS = 'Sports',
  ENTERTAINMENT = 'Entertainment',
  TECH = 'Tech',
}

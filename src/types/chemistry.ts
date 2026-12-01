export type PageRoute = 'home' | 'simulations' | 'blog';

export type SimulationId = 'titration' | 'ideal-gas' | 'calorimetry' | 'galvanic';

export type SimulationCategory = 'all' | 'asit-baz' | 'gazlar' | 'termodinamik' | 'elektrokimya';

export type IndicatorType = 'phenolphthalein' | 'bromothymol' | 'methylorange';

export interface SimulationMeta {
  id: SimulationId;
  weekLabel: string;
  formula: string;
  title: string;
  description: string;
  category: Exclude<SimulationCategory, 'all'>;
  categoryLabel: string;
  equation: string;
  temperature: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: string;
  publishedAt: string;
  readTime: string;
  title: string;
  summary: string;
  relatedSimId: SimulationId;
  keyFormula: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export type ToolCategory =
  | 'budgeting'
  | 'savings'
  | 'debt'
  | 'loan'
  | 'credit'
  | 'income'
  | 'investment'
  | 'tax';

export type FaqItem = { question: string; answer: string };

export type ToolConfig = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: ToolCategory;
  categoryLabel: string;
  intro: string;
  howItWorksSteps: string[];
  formula?: string;
  example?: string;
  faqs: FaqItem[];
  relatedToolSlugs: string[];
  relatedArticles: { href: string; title: string }[];
  lastUpdated: string;
};

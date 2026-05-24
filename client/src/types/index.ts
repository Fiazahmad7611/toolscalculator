export interface Calculator {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  path: string;
  popularity: number;
  trending: boolean;
  featured?: boolean;
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  count: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  image: string;
  author: string;
  date: string;
  readTime: string;
}

export interface SearchResult {
  calculators: Calculator[];
  categories: Category[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  favorites: string[];
  history: CalculationHistory[];
}

export interface CalculationHistory {
  calculatorId: string;
  calculatorName: string;
  input: Record<string, number | string>;
  result: Record<string, number | string>;
  timestamp: string;
}

export interface CalculatorProps {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}


export type ThemeMode = 'midnight' | 'solar' | 'evergreen';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export interface Quote {
  text: string;
  author: string;
}

export interface SearchResult {
  title: string;
  definition: string;
  etymology?: string;
  examples: string[];
  synonyms: string[];
}

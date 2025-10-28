
export interface Comment {
  id: number;
  author: string;
  text: string;
}

export interface Recipe {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  ingredients: string[];
  instructions: string[];
  rating: number;
  ratingsCount: number;
  comments: Comment[];
}

export interface RecipeSuggestion {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
}

export type Theme = 'light' | 'dark' | 'sepia';
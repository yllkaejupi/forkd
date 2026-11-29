export type Language = 'en' | 'sq';

// Text that exists in both languages: { en: "...", sq: "..." }
export type Translated<T = string> = {
  en: T;
  sq: T;
};

export type Category = 'breakfast' | 'lunch' | 'dinner' | 'desserts';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Unit = 'g' | 'ml' | 'tsp' | 'tbsp' | 'piece' | 'clove' | 'pinch';

export interface Ingredient {
  name: Translated;
  quantity: number;
  unit: Unit;
}

export interface Recipe {
  id: number;
  title: Translated;
  description: Translated;
  category: Category;
  image: string;
  popular?: boolean;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: Difficulty;
  ingredients: Ingredient[];
  steps: Translated<string[]>;
  tags: string[];
}

export interface GroceryItem {
  recipeId: number;
  ingredientIndex: number;
  completed: boolean;
}

export interface Collection {
  id: number;
  name: string;
  recipeIds: number[];
}
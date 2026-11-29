import { recipes } from '../../js/data/recipes.ts';
import type { GroceryItem, Ingredient, Recipe } from '../../js/types.ts';

// A grocery item together with the real ingredient it points to
export interface GroceryEntry {
  item: GroceryItem;
  ingredient: Ingredient;
}

export interface RecipeGroup {
  recipe: Recipe;
  entries: GroceryEntry[];
}

// Turns the flat grocery list into one group per recipe,
// in the order the recipes were first added.
export function groupByRecipe(items: GroceryItem[]): RecipeGroup[] {
  const groups = new Map<number, RecipeGroup>();

  for (const item of items) {
    const recipe = recipes.find(recipe => recipe.id === item.recipeId);
    const ingredient = recipe?.ingredients[item.ingredientIndex];

    // Skip items that don't match a recipe (e.g. saved in the old format)
    if (!recipe || !ingredient) continue;

    let group = groups.get(recipe.id);

    if (!group) {
      group = { recipe, entries: [] };
      groups.set(recipe.id, group);
    }

    group.entries.push({ item, ingredient });
  }

  return [...groups.values()];
}
import type { Collection, GroceryItem } from './types.ts';

const FAVORITES_KEY = 'forkd-favorites';
const GROCERY_LIST_KEY = 'forkd-grocery-list';
const COLLECTIONS_KEY = 'forkd-collections';

// One helper for reading any saved list from localStorage.
function loadList<T>(key: string): T[] {
  const stored = localStorage.getItem(key);

  return stored ? (JSON.parse(stored) as T[]) : [];
}

function saveList<T>(key: string, list: T[]): void {
  localStorage.setItem(key, JSON.stringify(list));
}

// Favorites
export function getFavorites(): number[] {
  return loadList<number>(FAVORITES_KEY);
}

export function saveFavorites(favorites: number[]): void {
  saveList(FAVORITES_KEY, favorites);
}

export function toggleFavorite(recipeId: number): number[] {
  const favorites = getFavorites();

  const updatedFavorites = favorites.includes(recipeId)
    ? favorites.filter(id => id !== recipeId)
    : [...favorites, recipeId];

  saveFavorites(updatedFavorites);
  return updatedFavorites;
}

// Grocery list
export function getGroceryList(): GroceryItem[] {
  return loadList<GroceryItem>(GROCERY_LIST_KEY);
}

export function saveGroceryList(groceryList: GroceryItem[]): void {
  saveList(GROCERY_LIST_KEY, groceryList);
}

// Collections
export function getCollections(): Collection[] {
  return loadList<Collection>(COLLECTIONS_KEY);
}

export function saveCollections(collections: Collection[]): void {
  saveList(COLLECTIONS_KEY, collections);
}

export function createCollection(name: string): Collection[] {
  const collections = getCollections();

  const newCollection: Collection = {
    id: Date.now(),
    name: name.trim(),
    recipeIds: []
  };

  const updatedCollections = [...collections, newCollection];
  saveCollections(updatedCollections);
  return updatedCollections;
}

// Applies `change` to the collection with this id and saves the result.
function updateCollection(
  collectionId: number,
  change: (collection: Collection) => Collection
): Collection[] {
  const updatedCollections = getCollections().map(collection =>
    collection.id === collectionId ? change(collection) : collection
  );

  saveCollections(updatedCollections);
  return updatedCollections;
}

export function addRecipeToCollection(collectionId: number, recipeId: number): Collection[] {
  return updateCollection(collectionId, collection =>
    collection.recipeIds.includes(recipeId)
      ? collection
      : { ...collection, recipeIds: [...collection.recipeIds, recipeId] }
  );
}

export function removeRecipeFromCollection(collectionId: number, recipeId: number): Collection[] {
  return updateCollection(collectionId, collection => ({
    ...collection,
    recipeIds: collection.recipeIds.filter(id => id !== recipeId)
  }));
}

export function renameCollection(collectionId: number, newName: string): Collection[] {
  return updateCollection(collectionId, collection => ({
    ...collection,
    name: newName.trim()
  }));
}

export function deleteCollection(collectionId: number): Collection[] {
  const updatedCollections = getCollections().filter(
    collection => collection.id !== collectionId
  );

  saveCollections(updatedCollections);
  return updatedCollections;
}
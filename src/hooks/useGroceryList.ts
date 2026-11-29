import { useEffect, useState } from 'react';
import { getGroceryList, saveGroceryList } from '../../js/storage.ts';
import type { GroceryItem } from '../../js/types.ts';

// Two items are the same if they point to the same ingredient of the same recipe
function isSameItem(a: GroceryItem, b: GroceryItem): boolean {
  return a.recipeId === b.recipeId && a.ingredientIndex === b.ingredientIndex;
}

// Holds the grocery list in React state and keeps it in sync with localStorage.
export function useGroceryList() {
  const [items, setItems] = useState<GroceryItem[]>(getGroceryList);

  useEffect(() => {
    const reload = () => setItems(getGroceryList());

    // "pageshow": the page came back with the Back button (the list may have changed)
    // "storage":  the list was changed in another tab
    window.addEventListener('pageshow', reload);
    window.addEventListener('storage', reload);

    return () => {
      window.removeEventListener('pageshow', reload);
      window.removeEventListener('storage', reload);
    };
  }, []);

  // Every change goes through here: update the screen AND save it
  function updateItems(newItems: GroceryItem[]) {
    setItems(newItems);
    saveGroceryList(newItems);
  }

  function toggleItem(target: GroceryItem) {
    updateItems(items.map(item =>
      isSameItem(item, target) ? { ...item, completed: !item.completed } : item
    ));
  }

  function removeItem(target: GroceryItem) {
    updateItems(items.filter(item => !isSameItem(item, target)));
  }

  function clearItems() {
    updateItems([]);
  }

  return { items, toggleItem, removeItem, clearItems };
}
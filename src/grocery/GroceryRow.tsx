import { Trash2 } from 'lucide-react';
import { t, localize } from '../../js/i18n/language.js';
import { formatAmount } from '../../js/ui.js';
import type { GroceryEntry } from './groupByRecipe.ts';

interface GroceryRowProps {
  entry: GroceryEntry;
  onToggle: () => void;
  onRemove: () => void;
}

export function GroceryRow({ entry, onToggle, onRemove }: GroceryRowProps) {
  const { item, ingredient } = entry;
  const name: string = localize(ingredient.name);

  return (
    <div className={`grocery-item ${item.completed ? 'completed' : ''}`}>
      <label className="ingredient-info">
        <input
          type="checkbox"
          className="ingredient-checkbox"
          checked={item.completed}
          onChange={onToggle}
        />

        <span className="ingredient-name">{name}</span>

        <span className="ingredient-quantity">
          {formatAmount(ingredient.quantity, ingredient.unit)}
        </span>
      </label>

      <button
        className="remove-ingredient"
        type="button"
        aria-label={t('grocery.removeItem', { name })}
        onClick={onRemove}
      >
        <Trash2 />
      </button>
    </div>
  );
}
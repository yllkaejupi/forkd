import { t, localize } from '../../js/i18n/language.js';
import type { GroceryItem } from '../../js/types.ts';
import type { RecipeGroup } from './groupByRecipe.ts';
import { GroceryRow } from './GroceryRow.tsx';

interface RecipeGroupSectionProps {
  group: RecipeGroup;
  onToggle: (item: GroceryItem) => void;
  onRemove: (item: GroceryItem) => void;
}

export function RecipeGroupSection({ group, onToggle, onRemove }: RecipeGroupSectionProps) {
  const { recipe, entries } = group;

  return (
    <section className="grocery-group">
      <div className="grocery-group-header">
        <a href={`recipe.html?id=${recipe.id}`} className="grocery-group-title">
          {localize(recipe.title)}
        </a>

        <span className="grocery-count">
          {t('grocery.ingredientCount', { count: entries.length })}
        </span>
      </div>

      <div className="grocery-list">
        {entries.map(entry => (
          <GroceryRow
            key={entry.item.ingredientIndex}
            entry={entry}
            onToggle={() => onToggle(entry.item)}
            onRemove={() => onRemove(entry.item)}
          />
        ))}
      </div>
    </section>
  );
}
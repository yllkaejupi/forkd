import { CircleCheck, ShoppingBasket } from 'lucide-react';
import { t } from '../../js/i18n/language.js';
import { useLanguage } from '../hooks/useLanguage.ts';
import { useGroceryList } from '../hooks/useGroceryList.ts';
import { groupByRecipe } from './groupByRecipe.ts';
import { RecipeGroupSection } from './RecipeGroupSection.tsx';

export function GroceryApp() {
  useLanguage(); // re-render when the language changes

  const { items, toggleItem, removeItem, clearItems } = useGroceryList();

  const groups = groupByRecipe(items);
  const entries = groups.flatMap(group => group.entries);

  if (entries.length === 0) {
    return (
      <div className="grocery-empty">
        <ShoppingBasket />
        <h3>{t('grocery.emptyTitle')}</h3>
        <p>{t('grocery.emptyText')}</p>
        <a href="../index.html" className="explore-recipes-btn">
          {t('grocery.exploreButton')}
        </a>
      </div>
    );
  }

  const remaining = entries.filter(entry => !entry.item.completed).length;

  return (
    <>
      <div className="grocery-toolbar">
        <p className="grocery-count">
          {t('grocery.ingredientCount', { count: entries.length })}
        </p>
      </div>

      {remaining === 0 && (
        <div className="grocery-completed-message">
          <CircleCheck />
          <span>{t('grocery.allChecked')}</span>
        </div>
      )}

      <div className="grocery-groups">
        {groups.map(group => (
          <RecipeGroupSection
            key={group.recipe.id}
            group={group}
            onToggle={toggleItem}
            onRemove={removeItem}
          />
        ))}
      </div>

      <div className="grocery-actions">
        <span className="grocery-count">
          {t('grocery.remaining', { count: remaining })}
        </span>

        <button className="clear-list" type="button" onClick={clearItems}>
          {t('grocery.clearAll')}
        </button>
      </div>
    </>
  );
}
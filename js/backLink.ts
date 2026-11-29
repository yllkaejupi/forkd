// The recipe page's "Back" link: goes back to the page the user came from
// (all recipes, a collection or the grocery list) instead of always home.

import { seasons } from './data/seasons.ts';
interface BackTarget {
  page: string;     // page the user came from without ".html"
  labelKey: string; // translation key for the link text
}

const BACK_TARGETS: BackTarget[] = [
  { page: 'all-recipes', labelKey: 'common.backToAllRecipes' },
  { page: 'collection', labelKey: 'common.backToCollection' },
  { page: 'grocery-list', labelKey: 'common.backToGroceryList' },
];

export function initBackLink(): void {
  const link = document.querySelector<HTMLAnchorElement>('.back-link');
  const label = link?.querySelector<HTMLSpanElement>('span');

  // No referrer: the page was opened directly, so keep "Back to Discover"
  if (!link || !label || !document.referrer) return;

  const previousPage = new URL(document.referrer);

  // Only pages from our own site count
  if (previousPage.origin !== location.origin) return;

  // "/pages/all-recipes.html" and "/pages/all-recipes" both become "all-recipes"
  const pageName = previousPage.pathname.split('/').pop()?.replace(/\.html$/, '');

  const target = BACK_TARGETS.find(target => target.page === pageName);

  if (!target) return;

  link.href = previousPage.href; // the full URL, so filters like ?category=dinner stay
  label.dataset.i18n = getLabelKey(target, previousPage);

  // Going "back" in history also restores where the user had scrolled to
  link.addEventListener('click', event => {
    if (history.length > 1) {
      event.preventDefault();
      history.back();
    }
  });
}

// Picks the link text. The seasonal section on the home page links to
// all-recipes.html?tag=winter, so that list gets "Back to Winter Recipes".
function getLabelKey(target: BackTarget, previousPage: URL): string {
  const tag = previousPage.searchParams.get('tag');

  if (target.page === 'all-recipes' && tag && tag in seasons) {
    return `seasons.${tag}.backLink`;
  }

  return target.labelKey;
}
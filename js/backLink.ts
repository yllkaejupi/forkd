// The recipe page's "Back" link: goes back to the page the user came from
// (all recipes, a collection or the grocery list) instead of always home.

interface BackTarget {
  page: string;     // file name of the page the user came from
  labelKey: string; // translation key for the link text
}

const BACK_TARGETS: BackTarget[] = [
  { page: 'all-recipes.html', labelKey: 'common.backToAllRecipes' },
  { page: 'collection.html', labelKey: 'common.backToCollection' },
  { page: 'grocery-list.html', labelKey: 'common.backToGroceryList' },
];

export function initBackLink(): void {
  const link = document.querySelector<HTMLAnchorElement>('.back-link');
  const label = link?.querySelector<HTMLSpanElement>('span');

  // No referrer: the page was opened directly, so keep "Back to Discover"
  if (!link || !label || !document.referrer) return;

  const previousPage = new URL(document.referrer);

  // Only pages from our own site count
  if (previousPage.origin !== location.origin) return;

  const target = BACK_TARGETS.find(target => previousPage.pathname.endsWith(target.page));

  if (!target) return;

  link.href = previousPage.href; // the full URL, so filters like ?category=dinner stay
  label.dataset.i18n = target.labelKey;

  // Going "back" in history also restores where the user had scrolled to
  link.addEventListener('click', event => {
    if (history.length > 1) {
      event.preventDefault();
      history.back();
    }
  });
}
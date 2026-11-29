import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initMobileNav } from '../../js/ui.js';
import { initLanguage } from '../../js/i18n/language.js';
import { GroceryApp } from './GroceryApp.tsx';

// The Lucide script from the CDN creates a global `lucide` variable.
// TypeScript can't see it, so we describe it here.
declare const lucide: { createIcons: () => void };

// The header and footer are still plain HTML, so they keep their old setup
initMobileNav();
initLanguage();
lucide.createIcons();

const container = document.querySelector('#grocery-content');

if (container) {
  createRoot(container).render(
    <StrictMode>
      <GroceryApp />
    </StrictMode>
  );
}
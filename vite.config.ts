import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

const root = import.meta.dirname;

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        allRecipes: resolve(root, 'pages/all-recipes.html'),
        recipe: resolve(root, 'pages/recipe.html'),
        collection: resolve(root, 'pages/collection.html'),
        grocery: resolve(root, 'pages/grocery-list.html'),
      },
    },
  },
});
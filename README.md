# forkd
A bilingual (English / Albanian) recipe discovery and cooking companion built with HTML, CSS, and Vanilla JavaScript.

## Features
- Browse and discover recipes across different categories
- Switch between English and Albanian anywhere on the site, including all recipes, ingredients and steps
- Search recipes in both languages, with forgiving spelling (works with or without ë and ç)
- Filter recipes by category, difficulty, cooking time and diet, with filters saved in the URL
- See a seasonal section that changes automatically with the time of year
- View detailed recipe information, including ingredients, instructions, and cooking times
- Follow recipes step by step in cooking mode
- Save favorites and organize recipes into personal collections
- Add ingredients to an interactive grocery list, one by one or all at once
- Mark purchased ingredients and manage shopping items
- Navigate through a responsive and user-friendly interface

## Built With
- HTML, CSS, JavaScript and TypeScript, bundled with [Vite](https://vite.dev)
- React for the grocery list page
- `localStorage` for favorites, collections, the grocery list and language choice
- [Lucide](https://lucide.dev) icons

## Getting Started
1. Clone the repository
2. Install the dependencies: `npm install`
3. Start the dev server: `npm run dev`
4. Open the link it prints (usually http://localhost:5173)

Other commands:
- `npm run build` builds the site into `dist/`
- `npm run preview` previews that build
- `npm run typecheck` checks the TypeScript
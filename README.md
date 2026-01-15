## Products Builder

An interactive React + TypeScript application scaffolded with Vite for browsing and previewing products with dynamic categories, colors, and rich UI components. The project demonstrates a modular component architecture, clean TypeScript interfaces, form validation helpers, and a responsive layout.

### Key Features

- **Product Management**: Create, edit, and delete products with real-time updates.
- **Dynamic Category Filtering**: Filter products by category without refreshing or losing state.
- **Smart Form Validation**: Robust validation ensuring data integrity during product creation and editing.
- **Interactive UI**:
  - Image preview and color picker.
  - "Choose a category..." default state for better UX.
  - Responsive product grid and modal dialogs.
- **Modern Asset Handling**: Optimized asset loading using Vite's URL import patterns.

### Tech Stack

- React 18 + TypeScript
- Vite (dev server and build)
- TailwindCSS (Styling)
- Headless UI (Accessible components)
- Lucide React & Tabler Icons (Iconography)
- ESLint (TypeScript config)

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or pnpm/yarn)

### Install

```bash
npm install
```

### Run (Development)

```bash
npm run dev
```

---

## Project Structure

```
Products Builder/
├─ src/
│  ├─ App.tsx                  # App shell and state management
│  ├─ index.css                # Global styles
│  ├─ main.tsx                 # App bootstrap
│  ├─ assets/                  # Static assets (Moved from public)
│  │  └─ Images/               # Product and category images
│  ├─ Components/
│  │  ├─ Landing/              # Landing page UI
│  │  ├─ ProductCard/          # Product card component
│  │  ├─ Footer/
│  │  └─ UI/                   # Reusable UI primitives (Button, Input, SelectBox, Modal)
│  ├─ Data/
│  │  └─ index.ts              # Mock data with inline asset URLs
│  ├─ Interfaces/
│  │  └─ index.ts              # TypeScript interfaces
│  ├─ Types/
│  │  └─ index.ts              # Gloabl types
│  ├─ Utils/
│  │  └─ functions.ts          # Utility functions
│  └─ Validation/
│     └─ index.ts              # Form validation schemas
├─ index.html                   # HTML entry
├─ eslint.config.js             # Lint configuration
├─ tsconfig*.json               # TypeScript configs
└─ vite.config.ts               # Vite configuration
```

---

## Available Scripts

- `npm run dev`: Start the development server with HMR
- `npm run build`: Create a production build in `dist/`
- `npm run preview`: Preview the production build locally
- `npm run lint`: Run ESLint on the project

---

## Notes

- **Assets**: Images are now located in `src/assets/Images` and imported directly in code to ensure proper bundling.
- **State Management**: The app uses derived state for filtering to ensure the main product list remains intact while switching filters.
- **Type Safety**: All components and data structures are strictly typed with TypeScript interfaces.

---

## License

This project is provided as-is for educational and demonstration purposes. Add a license if you plan to distribute.

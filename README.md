## Products Builder

An interactive React + TypeScript application scaffolded with Vite for browsing and previewing products with categories, colors, and rich UI components. The project demonstrates a modular component architecture, clean TypeScript interfaces, form validation helpers, and a responsive layout.

### Key Features

- Product cards with image, price, and actions
- Category selection and filtering UI
- Color picker circles for quick color previews
- Reusable UI primitives: Button, Input, Select, Modal, Error state
- Landing page and footer sections
- Type-safe data models and validation utilities

### Tech Stack

- React 18 + TypeScript
- Vite (dev server and build)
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
├─ public/
│  └─ Images/                  # Static assets (product/category images)
├─ src/
│  ├─ App.tsx                  # App shell and routes/wiring
│  ├─ index.css                # Global styles
│  ├─ main.tsx                 # App bootstrap (ReactDOM)
│  ├─ Components/
│  │  ├─ Landing/              # Landing page UI
│  │  │  └─ index.tsx
│  │  ├─ ProductCard/          # Product card component
│  │  │  └─ index.tsx
│  │  ├─ Footer/
│  │  │  └─ index.tsx
│  │  ├─ UI/                   # Reusable UI primitives
│  │  │  ├─ Button.tsx
│  │  │  ├─ DottedBackground.tsx
│  │  │  ├─ ErrorMessage.tsx
│  │  │  ├─ Input.tsx
│  │  │  ├─ Modal.tsx
│  │  │  └─ SelectBox.tsx
│  │  ├─ CircleColor.tsx       # Color picker circle
│  │  └─ Image.tsx             # Image wrapper
│  ├─ Data/
│  │  └─ index.ts              # Mock data (products, categories, etc.)
│  ├─ Interfaces/
│  │  └─ index.ts              # TypeScript interfaces and types
│  ├─ Utils/
│  │  └─ functions.ts          # Utility/helper functions
│  └─ Validation/
│     └─ index.ts              # Validation schemas/helpers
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

- Images live under `public/Images`; you can add your own assets there and reference them via `/Images/...` paths.
- Components are written in TypeScript with explicit props where applicable to keep the UI type-safe and maintainable.
- Feel free to customize UI primitives in `src/Components/UI/` to match your brand.

---

## License

This project is provided as-is for educational and demonstration purposes. Add a license if you plan to distribute.

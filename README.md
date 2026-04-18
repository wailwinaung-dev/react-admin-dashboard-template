# React Admin Dashboard Template

A robust, feature-rich React 19 application tailored for administrative interfaces with built-in Role-Based Access Control (RBAC). Built with modern web development tools including Vite, React Router v7, Tailwind CSS v4, and a feature-sliced architectural pattern for maximum scalability.

## 🚀 Tech Stack

### Core & Build Tools
- **React** (^19.2.0)
- **TypeScript** (~5.9.3)
- **Vite** (^7.2.4)

### Routing & State Management
- **React Router** (^7.11.0)
- **TanStack React Query** (^5.90.16) - Server state & data fetching
- **Zustand** (^5.0.9) - Client state management

### UI & Styling
- **Tailwind CSS** (^4.1.17)
- **Shadcn UI / Radix UI** - Accessible component primitives
- **Next Themes** - Dark/Light mode support
- **Lucide React** - Iconography
- **Sonner** - Toast notifications

### Forms, Tables & Utilities
- **TanStack React Table** (^8.21.3) - Advanced data tables
- **TanStack React Form / Zod** - Form building and schema validation
- **Axios** - HTTP client
- **dnd-kit** - Drag and drop functionality
- **date-fns & React Day Picker** - Date formatting and picking

## 📁 Project Structure

This project follows a **Feature-Sliced Design** to keep domains modular and maintainable.

```
src/
├── app/            # App-wide layouts, navigation, and core providers
├── assets/         # Static assets (SVGs, images)
├── components/     # Reusable global components
│   ├── common/     # Shared UI patterns (pickers, alerts, layouts)
│   ├── data-table/ # Advanced table components (pagination, filters)
│   └── ui/         # Base Shadcn UI components
├── config/         # App configurations (e.g., RBAC permissions)
├── features/       # Feature-sliced modules (The core of the app)
│   ├── auth/       # Login, authentication logic, and schemas
│   ├── permission/ # Permission management views and hooks
│   ├── role/       # Role assignments and management
│   └── user/       # User CRUD operations
├── hooks/          # Global custom React hooks
├── lib/            # Utility functions and library wrappers (axios, query-client)
└── stores/         # Global Zustand state (auth-store, rbac-store)
```

## ✨ Key Features

- **Role-Based Access Control (RBAC)**: Built-in flows for managing Users, Roles, and Permissions. Pages and actions are protected based on user roles (`protected-page.tsx`, `protected-action.tsx`).
- **Advanced Data Tables**: Highly interactive tables featuring sorting, pagination, and advanced filtering powered by TanStack Table.
- **Modular Architecture**: Self-contained feature folders that group related components, hooks, and schemas together.
- **Modern UI**: Responsive, accessible, and themeable interface with Radix UI primitives and Tailwind CSS.
- **Developer Experience**: Enforced code quality with ESLint, Prettier, and Husky (pre-commit hooks).

## 🛠️ Getting Started

### Prerequisites
Make sure you have Node.js (v20+ recommended) and a package manager like npm, yarn, or pnpm installed.

### Installation
1. Clone the repository.
2. Install the dependencies:

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

   The application will be running at the local Vite port (usually http://localhost:5173).

## 📜 Available Scripts

- `npm run dev`: Starts the local development server.
- `npm run build`: Type-checks the project using TypeScript (`tsc -b`) and builds the production bundle via Vite.
- `npm run preview`: Bootstraps a local web server to preview the production build.
- `npm run lint`: Runs ESLint across the codebase to catch errors.
- `npm run prepare`: Sets up Husky git hooks for local development.

## 🤝 Code Quality & Git Hooks

This project utilizes Husky and lint-staged to ensure high code quality.
Whenever you commit code, lint-staged will automatically run:

- `eslint --fix` on `.ts` and `.tsx` files.
- `prettier --write` on supported files (JS/TS, JSON, Markdown, CSS) to maintain consistent formatting.
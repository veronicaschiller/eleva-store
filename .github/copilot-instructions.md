# Eleva Store - AI Coding Agent Instructions

## Project Overview
React 19.2 + TypeScript + Vite e-commerce application using Rolldown-based Vite (v7.2.5) for faster builds and styled-components for styling.

## Stack & Architecture

### Core Technologies
- **React 19.2**: Latest React with new features (stable release)
- **TypeScript 5.9**: Strict mode enabled with modern ES2022 target
- **Vite (Rolldown)**: Using `rolldown-vite@7.2.5` override - faster Rust-based bundler alternative
- **styled-components 6.3**: CSS-in-JS styling solution
- **ESLint 9**: Flat config format with React Hooks + React Refresh rules

### Project Structure
```
src/
  ├── App.tsx          # Main application component
  ├── main.tsx         # Entry point with StrictMode
  ├── *.css            # Global/component styles
  └── assets/          # Static resources
```

## Development Workflows

### Commands
```bash
npm run dev        # Start dev server with HMR
npm run build      # TypeScript check (tsc -b) then Vite build
npm run lint       # ESLint with flat config
npm run preview    # Preview production build
```

### Build Process
Build command runs **TypeScript compilation first** (`tsc -b`) before Vite bundling. Always ensure type safety before builds.

## Code Conventions

### TypeScript Configuration
- **Strict Mode**: All strict checks enabled (`strict: true`)
- **Module System**: `bundler` resolution with `verbatimModuleSyntax`
- **Unused Checks**: `noUnusedLocals` and `noUnusedParameters` enforced
- **JSX**: Uses `react-jsx` (automatic runtime, no React import needed)
- Split configs: `tsconfig.app.json` (src/) and `tsconfig.node.json` (config files)

### ESLint Setup
- **Flat Config Format**: Uses new ESLint 9 `defineConfig` API
- **Key Rules**: React Hooks recommended + React Refresh for HMR
- **Global Ignores**: `dist/` folder excluded
- Files targeted: `**/*.{ts,tsx}`

### React Patterns
- **React 19 Features**: Project uses latest React stable release
- **StrictMode**: Always enabled in [main.tsx](src/main.tsx)
- **Entry Point**: Standard Vite setup with `createRoot` API
- **HMR**: Fast Refresh enabled via `@vitejs/plugin-react` with Babel (oxc in Rolldown mode)

### Styling Approach
- **styled-components**: Primary styling library (v6.3)
- **CSS Files**: Currently using traditional CSS imports alongside styled-components
- When adding styles, prefer styled-components for component-scoped styles

## Key Technical Details

### Vite Override
Project uses **Rolldown-based Vite** (faster Rust bundler) via npm override:
```json
"vite": "npm:rolldown-vite@7.2.5"
```
This affects build performance but maintains Vite API compatibility. Be aware of potential edge cases with plugins.

### Import Conventions
- **No `.ts`/`.tsx` in imports**: `verbatimModuleSyntax` requires omitting extensions
- **Asset imports**: Use `/` prefix for public folder (e.g., `/vite.svg`)
- **Module imports**: Relative paths for src files (e.g., `./App.tsx`)

### Type Safety
- **Non-null assertions**: Used sparingly (e.g., `document.getElementById('root')!`)
- **Force module detection**: All files treated as modules
- **No implicit any**: Strict type checking enforced

## Development Notes

- Project is in early stage (v0.0.0) - template-based setup
- No routing, state management, or API integration yet
- HTML lang is set to `en` in [index.html](index.html)
- App title: "eleva-store" - likely a store elevation/enhancement platform

## When Adding Features

1. **New Components**: Create in `src/` with `.tsx` extension, use styled-components for styling
2. **Type Definitions**: Place complex types in separate `.ts` files, leverage strict mode
3. **Assets**: Add to `src/assets/` or `public/` based on bundling needs
4. **Routing**: Will need react-router-dom (not yet installed)
5. **State**: No global state solution yet - consider Context API or external library when needed

## Testing & Quality
- No testing framework currently installed
- ESLint configured with recommended rules for React + TypeScript
- Consider adding Vitest when implementing tests (Vite-native test runner)

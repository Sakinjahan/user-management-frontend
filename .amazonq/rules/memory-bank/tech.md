# Technology Stack

## Programming Languages
- **TypeScript** (~5.8.2) - Primary language for type-safe development
- **JavaScript** (ES Modules) - Module system and runtime

## Core Framework
- **React** (^19.2.3) - UI library for building component-based interfaces
- **React DOM** (^19.2.3) - React renderer for web applications

## Build Tools
- **Vite** (^6.4.1) - Fast build tool and development server
- **@vitejs/plugin-react** (^5.0.0) - React plugin for Vite

## Styling
- **Tailwind CSS** (^4.1.18) - Utility-first CSS framework
- **PostCSS** (^8.5.6) - CSS transformation tool
- **Autoprefixer** (^10.4.23) - CSS vendor prefix automation
- **@tailwindcss/postcss** (^4.1.18) - Tailwind PostCSS plugin

## State Management
- **Redux Toolkit** (^2.11.2) - State management with simplified Redux patterns
- **React Redux** (^9.2.0) - React bindings for Redux

## Routing
- **React Router DOM** (^7.13.1) - Client-side routing for React applications

## UI Component Libraries
- **Radix UI** - Accessible, unstyled UI primitives:
  - @radix-ui/react-dialog (^1.1.15)
  - @radix-ui/react-dropdown-menu (^2.1.16)
  - @radix-ui/react-popover (^1.1.15)
  - @radix-ui/react-select (^2.2.6)
  - @radix-ui/react-slot (^1.2.4)
- **Lucide React** (^0.562.0) - Icon library

## Form Management
- **React Hook Form** (^7.71.1) - Performant form validation library
- **@hookform/resolvers** (^5.2.2) - Validation resolvers for React Hook Form
- **Zod** (^4.3.5) - TypeScript-first schema validation

## Data Visualization
- **Recharts** (^3.6.0) - Composable charting library for React

## AI Integration
- **@google/genai** (^1.37.0) - Google Gemini AI API client

## Utilities
- **date-fns** (^4.1.0) - Modern date utility library
- **clsx** (^2.1.1) - Utility for constructing className strings
- **tailwind-merge** (^3.4.0) - Merge Tailwind CSS classes without conflicts
- **class-variance-authority** (^0.7.1) - Component variant management

## UI Enhancements
- **Framer Motion** (^12.27.2) - Animation library for React
- **React Toastify** (^11.0.5) - Toast notification library
- **next-themes** (^0.4.6) - Theme management for dark/light mode

## Backend Dependencies (for reference)
- **Express** (^5.2.1) - Web framework for Node.js
- **Mongoose** (^9.1.4) - MongoDB object modeling
- **CORS** (^2.8.5) - Cross-origin resource sharing middleware

## Development Commands

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Starts Vite development server with hot module replacement.

### Production Build
```bash
npm run build
```
Creates optimized production build using Vite.

### Preview Production Build
```bash
npm run preview
```
Locally preview the production build.

## Environment Configuration
- **`.env.local`** - Environment variables file
  - `GEMINI_API_KEY` - Required for Google Gemini AI integration

## TypeScript Configuration
- **tsconfig.json** - TypeScript compiler configuration
- Strict type checking enabled
- ES module support

## Project Type
- **Module Type**: ES Modules (type: "module" in package.json)
- **Private Package**: Not published to npm registry

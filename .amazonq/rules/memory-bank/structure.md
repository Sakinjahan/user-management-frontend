# Project Structure

## Directory Organization

### `/src` - Source Code Root
Main application source code directory containing all React components, utilities, and business logic.

### `/src/app` - Application Pages
- **`/login`** - Login page components
- **`/register`** - Registration page components
- **`/profile`** - User profile page components

### `/src/components` - UI Components
- **`/common`** - Shared, reusable components used across multiple pages (e.g., TodoDetailModal)
- **`/dashboard`** - Dashboard-specific components
- **`/layout`** - Layout components (headers, footers, navigation)
- **`/ui`** - Base UI primitives and design system components (dialogs, buttons, badges, toasts)
- **Root level** - Feature-specific components (Header, TodoForm, TodoItem, TodoList, StatsDashboard)

### `/src/pages` - Page Components
- **`/auth`** - Authentication-related pages
- **`Dashboard.tsx`** - Main dashboard page component
- **`DashboardPage.tsx`** - Dashboard page wrapper
- **`ProfilePage.tsx`** - User profile page

### `/src/store` - Redux State Management
- **`/api`** - RTK Query API definitions and endpoints
- **`/slices`** - Redux state slices for different features
- **`store.ts`** - Redux store configuration

### `/src/services` - External Services
- **`geminiService.ts`** - Google Gemini AI API integration
- **`todoService.ts`** - Todo CRUD operations and business logic
- **`mockAuth.ts`** - Mock authentication service for development

### `/src/hooks` - Custom React Hooks
- **`reduxHooks.ts`** - Type-safe Redux hooks (useAppDispatch, useAppSelector)
- **`useTheme.ts`** - Theme management hook

### `/src/providers` - React Context Providers
- **`theme-provider.tsx`** - Theme context provider for dark/light mode

### `/src/utils` - Utility Functions
- **`dateUtils.ts`** - Date formatting and manipulation utilities

### `/src/lib` - Library Code
- **`utils.ts`** - General utility functions (e.g., className merging with clsx)

### `/src/data` - Static Data
- **`mockData.ts`** - Mock data for development and testing

### Root Files
- **`types.ts`** - TypeScript type definitions and interfaces
- **`App.tsx`** - Root application component with routing
- **`main.tsx`** - Application entry point

## Core Components and Relationships

### Component Hierarchy
```
App.tsx (Router)
├── ThemeProvider (Theme Context)
├── Header (Navigation)
├── Login/Register Pages (Auth)
├── Dashboard (Main Page)
│   ├── StatsDashboard (Analytics)
│   ├── TodoForm (Create/Edit)
│   ├── TodoList (Display)
│   │   └── TodoItem (Individual Task)
│   └── TodoDetailModal (View Details)
└── ProfilePage (User Profile)
```

### Data Flow Architecture
1. **UI Layer** - React components render user interface
2. **State Layer** - Redux store manages application state
3. **API Layer** - RTK Query handles data fetching and caching
4. **Service Layer** - Services encapsulate business logic and external API calls

### State Management Pattern
- Redux Toolkit for global state (todos, user, UI state)
- RTK Query for server state and API caching
- React Hook Form for local form state
- Custom hooks for reusable stateful logic
- Context API for theme management

## Architectural Patterns

### Component Design
- **Functional Components** - All components use React function components with hooks
- **TypeScript Interfaces** - Strict typing for props and state
- **Composition** - Small, focused components composed into larger features

### Styling Approach
- **Tailwind CSS** - Utility-first CSS framework
- **Class Variance Authority** - Component variant management
- **Responsive Design** - Mobile-first responsive layouts
- **Theme Support** - Dark/light mode with next-themes

### Code Organization
- **Feature-based** - Components grouped by feature/domain
- **Separation of Concerns** - UI, logic, and data layers clearly separated
- **Reusability** - Common components and utilities extracted for reuse

# Development Guidelines

## Code Quality Standards

### TypeScript Usage
- **Strict Typing**: All functions, parameters, and return types must be explicitly typed
- **Type Exports**: Export types and interfaces from dedicated type files (types.ts)
- **Enum Usage**: Use TypeScript enums for fixed sets of values (Priority, Category)
- **Interface Definitions**: Define interfaces for all data structures and component props

Example from types.ts:
```typescript
export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate?: string;
  createdAt: string;
  subTasks: SubTask[];
  activities?: ActivityLog[];
}
```

### Code Formatting
- **Arrow Functions**: Use arrow function syntax for all function declarations
- **Const Declarations**: Prefer const over let for immutable values
- **Export Pattern**: Use named exports for utilities and functions
- **Line Endings**: CRLF line endings (Windows standard)

Example from dateUtils.ts:
```typescript
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
```

### File Organization
- **Single Responsibility**: Each file should have a clear, single purpose
- **Named Exports**: Use named exports rather than default exports for utilities
- **Configuration Objects**: Extract configuration into separate objects for reusability

Example from toast.tsx:
```typescript
export const toastConfig = {
  position: "top-right" as ToastPosition,
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "light" as const,
};
```

## React Component Patterns

### Component Structure
- **Functional Components**: Use React.FC type for all components
- **Interface Props**: Define props interface above component
- **Early Returns**: Use early returns for null checks and loading states
- **Destructured Props**: Destructure props in function parameters

Example from TodoDetailModal.tsx:
```typescript
interface TodoDetailModalProps {
  todo: Todo | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (todo: Todo) => void;
}

const TodoDetailModal: React.FC<TodoDetailModalProps> = ({
  todo,
  isOpen,
  onClose,
  onEdit,
}) => {
  if (!todo) return null;
  // Component logic
};
```

### Component Composition
- **Radix UI Components**: Use Radix UI primitives for accessible UI components
- **Compound Components**: Leverage compound component patterns (Dialog, DialogContent, DialogHeader)
- **Prop Spreading**: Use spread operator for passing configuration objects

### State Management
- **Redux Hooks**: Use typed Redux hooks (useAppDispatch, useAppSelector)
- **Provider Wrapping**: Wrap app with Provider, BrowserRouter, and ThemeProvider in main.tsx
- **Store Configuration**: Centralize Redux store configuration in store.ts

Example from main.tsx:
```typescript
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
```

## Styling Conventions

### Tailwind CSS Usage
- **Utility Classes**: Use Tailwind utility classes directly in JSX
- **Responsive Design**: Apply responsive modifiers (sm:, md:, lg:)
- **Dark Mode**: Use 'class' strategy for dark mode (darkMode: 'class' in config)
- **Content Paths**: Include all component paths in Tailwind content array

Example from tailwind.config.js:
```javascript
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
};
```

### Dynamic Styling
- **Conditional Classes**: Use template literals for conditional styling
- **Color Mapping**: Create color mapping objects for enum-based styling
- **Badge Variants**: Use Badge component with custom className for status indicators

Example from TodoDetailModal.tsx:
```typescript
const priorityColors = {
  [Priority.LOW]: 'bg-blue-100 text-blue-800',
  [Priority.MEDIUM]: 'bg-yellow-100 text-yellow-800',
  [Priority.HIGH]: 'bg-orange-100 text-orange-800',
  [Priority.URGENT]: 'bg-red-100 text-red-800',
};

<Badge className={`${priorityColors[todo.priority]} capitalize`}>
  {todo.priority.toLowerCase()}
</Badge>
```

## Configuration Patterns

### Vite Configuration
- **Environment Variables**: Load env variables using loadEnv
- **Path Aliases**: Configure @ alias for root directory
- **Server Config**: Set port to 3000 and host to 0.0.0.0
- **Define Plugin**: Expose environment variables to client code

Example from vite.config.ts:
```typescript
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, '.'),
      }
    }
  };
});
```

### Error Handling
- **Null Checks**: Always check for null/undefined before accessing properties
- **Type Guards**: Use type guards for runtime type checking
- **Error Boundaries**: Implement error boundaries for component error handling
- **Toast Notifications**: Use toast utilities for user-facing error messages

## API Integration

### Service Layer
- **Separate Services**: Create dedicated service files for different APIs (geminiService, todoService)
- **Mock Services**: Provide mock services for development (mockAuth.ts)
- **Type Safety**: Ensure all API responses are typed

### Toast Notifications
- **Wrapper Functions**: Create wrapper functions for different toast types
- **Consistent Timing**: Use consistent autoClose times (success: 2000ms, error: 3000ms)
- **Loading States**: Use loading toasts for async operations with updateLoadingToast

Example from toast.tsx:
```typescript
export const showSuccessToast = (message: string) => {
  toast.success(message, {
    ...toastConfig,
    autoClose: 2000,
  });
};

export const showLoadingToast = (message: string) => {
  return toast.loading(message, {
    ...toastConfig,
    autoClose: false,
  });
};
```

## Best Practices

### Performance
- **React.StrictMode**: Always wrap app in StrictMode for development checks
- **Lazy Loading**: Consider code splitting for large components
- **Memoization**: Use React.memo for expensive components

### Accessibility
- **Radix UI**: Leverage Radix UI's built-in accessibility features
- **Semantic HTML**: Use semantic HTML elements where appropriate
- **ARIA Labels**: Add ARIA labels for screen readers when needed

### Code Reusability
- **Utility Functions**: Extract common logic into utility functions
- **Custom Hooks**: Create custom hooks for reusable stateful logic
- **Component Libraries**: Build reusable UI components in /components/ui

### Documentation
- **Type Annotations**: Types serve as inline documentation
- **Descriptive Names**: Use clear, descriptive variable and function names
- **Comments**: Add comments only for complex business logic, not obvious code

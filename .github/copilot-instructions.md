# Dooit Copilot Instructions

## Project Overview
**Dooit** is a React Native todo list application built with Expo, using TypeScript and file-based routing via Expo Router. It features todo list management with categories, pinning, search, and nested checklist items.

**Key Stack:**
- React Native (v0.81.5) with Expo (v54)
- TypeScript 5.9
- Zustand for state management
- Expo Router for navigation (file-based routing)
- React Native Reanimated for animations

---

## Architecture & Data Flow

### State Management (Zustand Store)
The single source of truth is in [libs/store.ts](libs/store.ts). All todo operations flow through `useTodoStore`:
- **Data model:** `TodoList[]` containing nested `TodoItem[]` (checklist items)
- **Key actions:** `addTodo`, `toggleItem`, `deleteTodo`, `togglePin`, `updateTodoTitle`, `updateTodoLabel`, `addItem`, `updateItemText`
- **Important:** Items are immutable updates (using `.map()` to create new arrays)

### Navigation & Routing
File-based routing with Expo Router:
- [app/_layout.tsx](app/_layout.tsx) - Root layout with `Stack.Protected` guard for onboarding
- [app/index.tsx](app/index.tsx) - Home screen (main todo list view with filtering)
- [app/create-todo.tsx](app/create-todo.tsx) - Todo creation flow
- [app/todo-detail/[id].tsx](app/todo-detail/[id].tsx) - Dynamic route for individual todo detail/edit
- [app/onboarding.tsx](app/onboarding.tsx) - First-run onboarding screen

### Context API (Onboarding)
[context/onboarding-context.tsx](context/onboarding-context.tsx) manages first-run flow:
- `useOnboarding()` hook checks `hasOnboarded` boolean
- `Stack.Protected` guard redirects to onboarding if `hasOnboarded` is false
- **Pattern:** Context + hook combination for accessing onboarding state

---

## Component Organization

### Component Patterns
- **Functional components with hooks** - all components use React hooks
- **Props typing:** Component-specific types in [libs/types.ts](libs/types.ts) (e.g., `TodoCardProps`, `FABProps`)
- **Styling:** Separate `.styles.ts` files using React Native `StyleSheet.create()`

### Key Components
| File | Purpose |
|------|---------|
| [components/TodoCard.tsx](components/TodoCard.tsx) | Renders individual todo with checklist items, click navigates to detail view |
| [components/FAB.tsx](components/FAB.tsx) | Floating action button for creating new todos |
| [components/SearchBar.tsx](components/SearchBar.tsx) | Search input with cancel button |
| [components/TabToggle.tsx](components/TabToggle.tsx) | Filters "All" vs "Pinned" todos |
| [components/Header.tsx](components/Header.tsx) | Navigation header with logo and search icon |
| [components/EmptyState.tsx](components/EmptyState.tsx) | Shown when no todos exist |

**Navigation Pattern:** Components use `router.push()` with typed pathname strings:
```tsx
router.push({
  pathname: "/todo-detail/[id]",
  params: { id: todo.id },
} as any)
```

---

## Styling & Design System

### Color System
All colors defined in [constants/colors.ts](constants/colors.ts):
- **UI:** primary (black), secondary (gray), accent, borders
- **Card backgrounds:** `cardYellow`, `cardGreen`, `cardPurple`, `cardPink` (tied to labels)

### Layout Patterns
- Use `SafeAreaView` for screen containers
- StyleSheet created per screen/component (avoid inline styles)
- Flex-based layouts for responsive design

---

## Developer Workflows

### Getting Started
```bash
npm install          # Install dependencies
npx expo start       # Start development server
```

### Running on Platforms
```bash
npm run android      # Android emulator
npm run ios          # iOS simulator
npm run web          # Web browser
npm run lint         # Run ESLint
```

### Type Checking
```bash
npx tsc --noEmit     # Validate TypeScript (via tsconfig.json)
```

---

## Key Conventions & Patterns

1. **Label System:** Fixed enum-like string type `Label = "İş" | "Kişisel" | "Finans" | "Diğer"` (Turkish category names)
2. **ID Generation:** Simple `Math.random().toString(36).substring(7)` - not production-ready for persistence
3. **Date Format:** Turkish locale `toLocaleDateString("tr-TR")`
4. **State Updates:** Always create new arrays/objects (no mutation in Zustand)
5. **Component Props:** Use discriminated types in [libs/types.ts](libs/types.ts) for type safety

---

## Common Workflows for AI Agents

- **Adding a new todo field:** Update `TodoList` type → add action to store → update styling/components
- **Creating a detail screen:** Use dynamic route `[id].tsx` → access params with `route.params` → read from store via `useTodoStore()`
- **Adding search/filter:** Implement in component state → filter todos array before rendering
- **Styling changes:** Never edit inline - create/update `.styles.ts` file using `StyleSheet.create()`

---

## Testing & Debugging

- **Mock data:** [constants/mockData.ts](constants/mockData.ts) provides seed data for development
- **No persistent storage:** Data only in Zustand store (resets on app reload)
- **Debugging routes:** Use `Stack.Screen` to verify routing; logs appear in Expo terminal

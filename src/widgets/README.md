# Widgets Layer

This directory contains composite components (widgets) that combine multiple features and entities to create complete UI sections.

## What are Widgets?

In Feature Slice Design (FSD), widgets are:
- **Composite components** that combine features, entities, and shared components
- **Self-contained** UI sections with complete functionality
- **Business-logic aware** but not business-logic heavy
- **Page-level components** that can be directly used in pages

## Available Widgets

### 📑 Header Widget

**Path:** `src/widgets/header/`

**Purpose:** Main application header with navigation and user controls

**Components:**
- `Header.tsx` - Main header component with all features
- `UserMenu.tsx` - User profile dropdown menu
- `Notifications.tsx` - Notification system with badge
- `QuickActions.tsx` - Context-aware quick action menu
- `HeaderExample.tsx` - Example implementation for testing

**Features:**
- ✅ Sticky header with backdrop blur
- ✅ Global search (desktop + mobile)
- ✅ Role-based navigation integration
- ✅ Real-time notifications
- ✅ User profile with avatar
- ✅ Quick actions menu
- ✅ Mobile responsive design

**Usage:**
```tsx
import { Header } from "@/widgets/header";

<Header user={user} onLogout={handleLogout} />
```

---

### 🗂️ Sidebar Widget

**Path:** `src/widgets/sidebar/`

**Purpose:** Desktop sidebar navigation panel

**Components:**
- `Sidebar.tsx` - Collapsible sidebar with navigation

**Features:**
- ✅ Collapsible/expandable
- ✅ Role-based menu items
- ✅ Active state highlighting
- ✅ Quick access section
- ✅ Smooth transitions
- ✅ Desktop only (hidden on mobile)

**Usage:**
```tsx
import { Sidebar } from "@/widgets/sidebar";
import { getNavigationByRole } from "@/features/navigation";

const navigation = getNavigationByRole(user.role);

<Sidebar navigation={navigation} userRole={user.role} />
```

---

### 📐 Layout Widget

**Path:** `src/widgets/layout/`

**Purpose:** Complete dashboard layout structure

**Components:**
- `DashboardLayout.tsx` - Main layout wrapper combining header + sidebar
- `layout-context.tsx` - Layout state management (for future enhancements)

**Features:**
- ✅ Integrated header and sidebar
- ✅ Content area with proper spacing
- ✅ Responsive design
- ✅ Role-based navigation
- ✅ Layout state provider

**Usage:**
```tsx
import { DashboardLayout } from "@/widgets/layout";

<DashboardLayout user={user} onLogout={handleLogout}>
  {children}
</DashboardLayout>
```

---

### 📊 Dashboard Widget

**Path:** `src/widgets/dashboard/`

**Purpose:** Dashboard-specific widgets and components

**Status:** Existing - Contains dashboard statistics and charts

---

### 📅 Event Widget

**Path:** `src/widgets/event/`

**Purpose:** Event-related widgets

**Status:** Existing - Contains event calendar and cards

---

### 📆 Leave Widget

**Path:** `src/widgets/leave/`

**Purpose:** Leave management widgets

**Status:** Existing - Contains leave balance and history

---

### 📁 Project Widget

**Path:** `src/widgets/project/`

**Purpose:** Project management widgets

**Status:** Existing - Contains project overview and progress

---

### ⏱️ Timesheet Widget

**Path:** `src/widgets/timesheet/`

**Purpose:** Timesheet tracking widgets

**Status:** Existing - Contains timesheet entries and summary

---

## Widget Structure

Each widget follows this structure:

```
widget-name/
├── ui/              # UI components
│   ├── Component1.tsx
│   ├── Component2.tsx
│   └── ...
├── model/           # State management (optional)
│   └── context.tsx
├── lib/             # Widget-specific utilities (optional)
│   └── utils.ts
└── index.ts         # Public API
```

## Naming Conventions

- **Widget names:** PascalCase (e.g., `Header`, `Sidebar`)
- **Files:** PascalCase for components (e.g., `UserMenu.tsx`)
- **Folders:** kebab-case (e.g., `header/`, `sidebar/`)
- **Exports:** Named exports from index.ts

## Guidelines

### When to Create a Widget

Create a widget when:
- ✅ Combining multiple features/entities
- ✅ Creating a reusable page section
- ✅ Building composite UI with business logic
- ✅ Need to share code across multiple pages

### When NOT to Create a Widget

Don't create a widget for:
- ❌ Simple UI components (use `shared/ui/`)
- ❌ Business entities (use `entities/`)
- ❌ User interactions (use `features/`)
- ❌ Page-specific code (keep in `pages/`)

### Widget Dependencies

Widgets CAN import from:
- ✅ `features/` - Business features
- ✅ `entities/` - Business entities
- ✅ `shared/` - Shared components and utilities

Widgets CANNOT import from:
- ❌ Other widgets (avoid circular dependencies)
- ❌ `pages/` - Pages should import widgets, not vice versa

## Best Practices

1. **Keep widgets focused** - Each widget should have a single, clear purpose
2. **Make them reusable** - Design for use across multiple pages
3. **Manage state locally** - Use context providers for widget-specific state
4. **Export clean APIs** - Only export what's needed from index.ts
5. **Document props** - Use TypeScript interfaces with JSDoc comments
6. **Handle errors gracefully** - Include error boundaries when appropriate
7. **Test independently** - Widgets should be testable in isolation

## TypeScript

All widgets use TypeScript with strict mode:

```tsx
// Example widget props
interface HeaderProps {
  user: User;
  onLogout?: () => void;
  className?: string;
}

export function Header({ user, onLogout, className }: HeaderProps) {
  // Implementation
}
```

## Styling

Widgets use:
- **Tailwind CSS** for styling
- **CSS modules** (optional, for complex styles)
- **className prop** for customization
- **cn utility** from `@/shared/lib/utils`

## Testing

(Future enhancement)

```tsx
// Example test
describe('Header', () => {
  it('renders user name', () => {
    render(<Header user={mockUser} />);
    expect(screen.getByText(mockUser.name)).toBeInTheDocument();
  });
});
```

## Documentation

Each widget should have:
- ✅ JSDoc comments for components and props
- ✅ README (for complex widgets)
- ✅ Example usage in comments or separate file
- ✅ Type definitions

## Related Documentation

- [HEADER_NAVIGATION_IMPLEMENTATION.md](../../HEADER_NAVIGATION_IMPLEMENTATION.md) - Header widget implementation guide
- [HEADER_NAVIGATION_QUICK_REFERENCE.md](../../HEADER_NAVIGATION_QUICK_REFERENCE.md) - Quick reference
- [FSD_NEXTJS_COMPLETE_STRUCTURE.md](../../FSD_NEXTJS_COMPLETE_STRUCTURE.md) - FSD architecture guide
- [COMPONENT_HIERARCHY.ts](./COMPONENT_HIERARCHY.ts) - Visual component hierarchy

## Contributing

When adding a new widget:

1. Create folder in `src/widgets/`
2. Add `ui/` directory for components
3. Add `model/` directory if needed for state
4. Create `index.ts` with public exports
5. Update this README
6. Add TypeScript interfaces
7. Document usage examples
8. Consider mobile responsiveness

---

**Last Updated:** January 2026  
**Architecture:** Feature Slice Design (FSD)  
**Framework:** Next.js 14+ (App Router)

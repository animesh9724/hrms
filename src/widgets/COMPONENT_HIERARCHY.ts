/**
 * Component Hierarchy Diagram
 * 
 * Visual representation of the header and navigation component structure
 */

/*

┌─────────────────────────────────────────────────────────────────────────────┐
│                          DashboardLayout Widget                              │
│  (src/widgets/layout/ui/DashboardLayout.tsx)                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │                           Header Widget                             │    │
│  │  (src/widgets/header/ui/Header.tsx)                                 │    │
│  ├────────────────────────────────────────────────────────────────────┤    │
│  │                                                                      │    │
│  │  ┌────────────┐  ┌──────────┐  ┌──────────────┐  ┌──────────┐    │    │
│  │  │  MobileNav │  │  Search  │  │ QuickActions │  │ Notif.   │    │    │
│  │  │  (Feature) │  │   Bar    │  │   (Widget)   │  │ (Widget) │    │    │
│  │  └────────────┘  └──────────┘  └──────────────┘  └──────────┘    │    │
│  │                                                                      │    │
│  │  ┌─────────────────────────────────────────────────────────────┐  │    │
│  │  │                      UserMenu (Widget)                       │  │    │
│  │  │  • Profile • Settings • Help • Logout                        │  │    │
│  │  └─────────────────────────────────────────────────────────────┘  │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│  ┌───────────────────────┬────────────────────────────────────────────┐    │
│  │                       │                                             │    │
│  │   Sidebar Widget      │         Main Content Area                  │    │
│  │  (Desktop Only)       │                                             │    │
│  │                       │                                             │    │
│  │  ┌─────────────────┐  │         {children}                         │    │
│  │  │ Navigation      │  │                                             │    │
│  │  │ (Feature)       │  │                                             │    │
│  │  ├─────────────────┤  │                                             │    │
│  │  │ • Dashboard     │  │                                             │    │
│  │  │ • Employees     │  │                                             │    │
│  │  │ • Attendance    │  │                                             │    │
│  │  │ • Leave         │  │                                             │    │
│  │  │ • Projects      │  │                                             │    │
│  │  │ • ...           │  │                                             │    │
│  │  ├─────────────────┤  │                                             │    │
│  │  │ Quick Access    │  │                                             │    │
│  │  │ • Approvals     │  │                                             │    │
│  │  │ • Profile       │  │                                             │    │
│  │  └─────────────────┘  │                                             │    │
│  │                       │                                             │    │
│  └───────────────────────┴────────────────────────────────────────────┘    │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘


COMPONENT LAYERS (FSD Architecture)
════════════════════════════════════

┌──────────────────────────────────────────────────────────────────┐
│  WIDGETS LAYER (Composite Components)                            │
├──────────────────────────────────────────────────────────────────┤
│  • DashboardLayout  - Complete layout structure                  │
│  • Header           - Top navigation bar                         │
│  • Sidebar          - Side navigation panel                      │
│  • UserMenu         - User profile dropdown                      │
│  • Notifications    - Notification system                        │
│  • QuickActions     - Quick action menu                          │
└──────────────────────────────────────────────────────────────────┘
                              ▲
                              │
                              │ uses
                              │
┌──────────────────────────────────────────────────────────────────┐
│  FEATURES LAYER (Business Features)                              │
├──────────────────────────────────────────────────────────────────┤
│  • navigation/                                                    │
│    - navigation-config.ts  (Role-based menu configuration)       │
│    - NavigationMenu.tsx    (Desktop menu component)              │
│    - MobileNav.tsx        (Mobile drawer component)              │
└──────────────────────────────────────────────────────────────────┘
                              ▲
                              │
                              │ uses
                              │
┌──────────────────────────────────────────────────────────────────┐
│  SHARED LAYER (Reusable Components & Utils)                      │
├──────────────────────────────────────────────────────────────────┤
│  • ui/                  (shadcn/ui components)                   │
│    - button, dropdown-menu, sheet, avatar, etc.                  │
│  • lib/                 (Utilities)                              │
│    - utils.ts (cn helper)                                        │
│    - auth/types.ts (User type)                                   │
└──────────────────────────────────────────────────────────────────┘


ROLE-BASED NAVIGATION FLOW
═══════════════════════════

User Object
    │
    │ role: "Admin" | "HR" | "Supervisor" | "Employee"
    │
    ▼
getNavigationByRole(role)
    │
    │ Returns: NavigationConfig { main[], quick[] }
    │
    ├─► Admin Navigation (12 items)
    │   • Dashboard, Employees, Attendance, Leave, WFH,
    │     Timesheet, Projects, Events, Tickets, Organization,
    │     Reports, Analytics
    │
    ├─► HR Navigation (8 items)
    │   • Dashboard, Employees, Attendance, Leave, WFH,
    │     Events, Organization, Reports
    │
    ├─► Supervisor Navigation (8 items)
    │   • Dashboard, My Team, Attendance, Leave, WFH,
    │     Timesheet, Projects, Events
    │
    └─► Employee Navigation (8 items)
        • Dashboard, My Attendance, My Leave, WFH,
          My Timesheet, My Projects, Events, My Tickets


COMPONENT DATA FLOW
════════════════════

┌─────────────┐
│    User     │
│  (with role)│
└──────┬──────┘
       │
       ▼
┌──────────────────┐
│ DashboardLayout  │
│                  │
│ • Gets user role │
│ • Fetches nav    │
│   config         │
└──────┬───────────┘
       │
       ├──────────────────┐
       │                  │
       ▼                  ▼
┌─────────────┐    ┌──────────────┐
│   Header    │    │   Sidebar    │
│             │    │              │
│ • Shows nav │    │ • Shows nav  │
│ • User menu │    │   menu       │
│ • Notif.    │    │ • Collapsible│
└─────────────┘    └──────────────┘


RESPONSIVE BEHAVIOR
═══════════════════

┌─────────────────────────────────────────────────────────┐
│  Mobile (< 768px)                                        │
├─────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────┐   │
│  │ ☰  [Logo]          [Search] [🔔] [👤]          │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  • Hamburger menu opens MobileNav drawer               │
│  • Search toggles mobile search bar                     │
│  • No sidebar visible                                   │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Tablet (768px - 1024px)                                 │
├─────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────┐   │
│  │ [Logo]    [Search Bar]   [Quick] [🔔] [👤]      │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌────┬───────────────────────────────────────────┐     │
│  │ 📊 │                                            │     │
│  │ 👥 │          Content Area                     │     │
│  │ 📅 │                                            │     │
│  │    │                                            │     │
│  └────┴───────────────────────────────────────────┘     │
│                                                          │
│  • Collapsed sidebar (icons only)                       │
│  • Tooltips on hover                                    │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Desktop (> 1024px)                                      │
├─────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────┐   │
│  │ [Logo]    [Search Bar]   [Quick] [🔔] [👤]      │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌───────────────┬─────────────────────────────────┐    │
│  │ 📊 Dashboard  │                                  │    │
│  │ 👥 Employees  │      Content Area               │    │
│  │ 📅 Attendance │                                  │    │
│  │ 📆 Leave      │                                  │    │
│  │ 🏠 WFH        │                                  │    │
│  │ ⏰ Timesheet  │                                  │    │
│  │ ...           │                                  │    │
│  │───────────────│                                  │    │
│  │ Quick Access  │                                  │    │
│  │ ✓ Approvals   │                                  │    │
│  │ 👤 Profile    │                                  │    │
│  └───────────────┴─────────────────────────────────┘    │
│                                                          │
│  • Full sidebar with labels                             │
│  • All features visible                                 │
└─────────────────────────────────────────────────────────┘


FILE ORGANIZATION (FSD)
═══════════════════════

src/
│
├── features/               # Business features
│   └── navigation/
│       ├── config/
│       │   └── navigation-config.ts    # Role configurations
│       ├── ui/
│       │   ├── NavigationMenu.tsx      # Desktop menu
│       │   └── MobileNav.tsx          # Mobile menu
│       └── index.ts                    # Public API
│
├── widgets/                # Composite components
│   ├── header/
│   │   ├── ui/
│   │   │   ├── Header.tsx             # Main header
│   │   │   ├── UserMenu.tsx           # User dropdown
│   │   │   ├── Notifications.tsx      # Notifications
│   │   │   └── QuickActions.tsx       # Quick actions
│   │   └── index.ts
│   │
│   ├── sidebar/
│   │   ├── ui/
│   │   │   └── Sidebar.tsx            # Desktop sidebar
│   │   └── index.ts
│   │
│   └── layout/
│       ├── ui/
│       │   └── DashboardLayout.tsx    # Complete layout
│       ├── model/
│       │   └── layout-context.tsx     # Layout state
│       └── index.ts
│
└── shared/                 # Reusable code
    ├── ui/                # UI components
    └── lib/               # Utilities


IMPORT PATHS
════════════

✓ Features:   @/features/navigation
✓ Widgets:    @/widgets/header, @/widgets/sidebar, @/widgets/layout
✓ Shared UI:  @/shared/ui/button, @/shared/ui/dropdown-menu
✓ Shared Lib: @/shared/lib/utils, @/shared/lib/auth/types


KEY DEPENDENCIES
════════════════

• next@14+              (App Router, navigation)
• react@18+             (Core framework)
• typescript            (Type safety)
• tailwindcss           (Styling)
• lucide-react          (Icons)
• @radix-ui/*          (shadcn/ui primitives)

*/

export const COMPONENT_ARCHITECTURE = "Feature Slice Design (FSD)";
export const VERSION = "1.0.0";
export const STATUS = "Production Ready";

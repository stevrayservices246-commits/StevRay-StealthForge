# Design Guidelines: Automated Business Platform

## Design Approach
**System Selected**: Material Design with Carbon Design influences
**Justification**: Information-dense business platform requiring data visualization, dashboard interfaces, and productivity tools. Material provides robust component patterns while Carbon adds enterprise-grade data handling.

## Typography
- **Primary Font**: Inter (Google Fonts)
- **Secondary Font**: JetBrains Mono (for metrics/data)
- **Hierarchy**:
  - H1: text-4xl font-bold (Dashboard titles)
  - H2: text-2xl font-semibold (Section headers)
  - H3: text-xl font-medium (Card headers)
  - Body: text-base (Default content)
  - Small: text-sm (Metadata, timestamps)
  - Tiny: text-xs (Labels, badges)

## Layout System
**Spacing Units**: Tailwind 2, 4, 6, 8, 12, 16 units
- Component padding: p-6
- Section margins: mb-8
- Card spacing: gap-6
- Dense areas: p-4, gap-4
- Micro spacing: gap-2

## Core Components

### Dashboard Layout
- **Sidebar Navigation** (fixed, w-64): Revenue streams, analytics, VA management, settings
- **Top Bar** (h-16): Quick stats, notifications, profile menu
- **Main Content Area**: max-w-7xl with responsive grid layouts

### Revenue Stream Cards
Grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
Each card includes:
- Revenue stream icon (Heroicons)
- Current revenue metric (large, bold)
- Performance graph (mini sparkline)
- Quick action buttons
- Status indicators

### Data Tables
- Striped rows for readability
- Sortable headers with icons
- Row actions (edit, delete, view)
- Pagination controls
- Filters and search bar

### Analytics Dashboard
- **KPI Cards** (4-column grid): Total revenue, active streams, VA performance, automation uptime
- **Charts Section**: Line charts for revenue trends, bar charts for stream comparison
- **Real-time Metrics**: Live updating counters with pulse animations

### VA Management Interface
- List view with avatar placeholders
- Task assignment cards
- Performance tracking tables
- Activity timeline

### Forms & Inputs
- Floating labels for all inputs
- Clear validation states (border indicators)
- Helper text below fields (text-sm)
- Action buttons right-aligned

## Navigation
- **Sidebar**: Collapsible on mobile (hamburger menu)
- **Breadcrumbs**: Always visible above content
- **Tab Navigation**: For multi-section pages (revenue streams, settings)

## Data Visualization
- Use Chart.js via CDN
- Consistent chart colors across platform
- Tooltips on hover with detailed metrics
- Responsive sizing

## Icons
**Library**: Heroicons (outline for navigation, solid for actions)
- Revenue streams: CurrencyDollarIcon, ChartBarIcon
- Management: UsersIcon, Cog6ToothIcon
- Actions: PencilIcon, TrashIcon, EyeIcon

## Component Patterns
- **Cards**: Elevated surfaces with rounded corners (rounded-lg), shadow-md
- **Buttons**: Solid primary actions, outlined secondary, text-only tertiary
- **Badges**: Small, rounded-full for status indicators
- **Alerts**: Full-width banners for system notifications
- **Modals**: Centered overlay for confirmations, forms

## Responsive Breakpoints
- Mobile: Single column, collapsible sidebar
- Tablet (md:): 2-column grids
- Desktop (lg:): 3-4 column grids, expanded sidebar

## Privacy-First Design
- No user photos/avatars (use initials or abstract shapes)
- Generic placeholder text
- Obfuscated data in screenshots/demos
- Clear privacy indicators throughout

## Key Screens Structure
1. **Dashboard Home**: KPI overview + revenue stream cards + recent activity
2. **Revenue Streams**: Tabbed interface for each stream type with dedicated analytics
3. **VA Management**: List view + task assignment + performance metrics
4. **Analytics**: Comprehensive charts + export functionality
5. **Settings**: Form-based configuration panels

**Animations**: Minimal - only loading states, data updates (subtle pulse), and modal transitions
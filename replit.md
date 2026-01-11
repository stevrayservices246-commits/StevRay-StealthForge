# Automated Business Platform

## Overview

This is an automated business management platform designed to help users track and manage multiple revenue streams, virtual assistants (VAs), automated tasks, payments, and backups. The application provides a comprehensive dashboard interface for monitoring business operations with real-time KPIs, activity feeds, and automation controls.

The platform supports five revenue stream types: content sites, micro-SaaS, affiliate marketing, digital assets, and e-commerce. It includes VA task management with Kanban-style workflows, payment account integration, automated backup scheduling, and configurable automation tasks.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, local React state for UI
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style variant)
- **Design System**: Material Design with Carbon Design influences, optimized for information-dense dashboards
- **Build Tool**: Vite with React plugin

The frontend follows a pages-based architecture with shared components. Each page (Dashboard, Revenue Streams, VA Management, Automation, Payments, Backups, Settings) has its own file in `client/src/pages/`. Reusable components are in `client/src/components/` with UI primitives in `client/src/components/ui/`.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **HTTP Server**: Node.js native `http.createServer` wrapping Express
- **API Design**: RESTful JSON APIs under `/api/*` prefix
- **Development**: Vite dev server middleware for HMR during development
- **Production**: Static file serving from built assets

The backend uses a storage abstraction layer (`server/storage.ts`) that defines interfaces for all data operations. This allows swapping storage implementations without changing route handlers.

### Data Storage
- **Current**: In-memory storage (`MemStorage` class in `server/storage.ts`)
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Validation**: Zod schemas generated from Drizzle schemas via `drizzle-zod`
- **Future**: Can be upgraded to PostgreSQL using Drizzle ORM (schema already defined)

Data entities include: users, revenue_streams, revenue_metrics, va_profiles, va_tasks, payment_accounts, payment_events, automation_tasks, and backup_jobs. The MVP uses seeded demo data for demonstration.

### Build System
- **Client**: Vite builds to `dist/public`
- **Server**: esbuild bundles server code to `dist/index.cjs`
- **Optimization**: Common dependencies are bundled to reduce cold start times

## External Dependencies

### Storage (MVP)
- **In-Memory Storage**: Demo data seeded on startup (no database required for MVP)
- **Note**: Production deployment can upgrade to PostgreSQL using the existing Drizzle schemas

### UI Component Libraries
- **Radix UI**: Primitive components for accessibility (dialogs, dropdowns, tabs, etc.)
- **shadcn/ui**: Pre-styled component collection built on Radix
- **Lucide React**: Icon library
- **react-icons**: Additional icons (PayPal, Google Pay icons)
- **Embla Carousel**: Carousel functionality
- **react-day-picker**: Date picker component
- **Recharts**: Chart library for data visualization

### Form Handling
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Zod resolver for form validation
- **Zod**: Schema validation

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling
- **@replit/vite-plugin-dev-banner**: Development environment banner

### Fonts
- **Google Fonts**: Inter (primary), JetBrains Mono (metrics/data display), DM Sans, Fira Code, Geist Mono
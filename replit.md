# MSport Betting Platform

## Overview

This is a full-stack sports betting application built with React, Express, TypeScript, and PostgreSQL. The application mimics the MSport betting platform with features for sports betting, live matches, casino games, and user management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: Zustand for betslip management
- **UI Components**: Radix UI components with shadcn/ui styling
- **Styling**: Tailwind CSS with custom MSport branding
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon serverless PostgreSQL
- **API Design**: RESTful endpoints
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **Development**: Hot module replacement with Vite middleware

### Monorepo Structure
- **`client/`**: React frontend application
- **`server/`**: Express.js backend API
- **`shared/`**: Shared TypeScript types and database schema
- **`migrations/`**: Database migration files

## Key Components

### Database Schema (`shared/schema.ts`)
- **Users**: User accounts with balance and authentication
- **Sports**: Different sports categories with event counts
- **Teams**: Team information with logos and abbreviations
- **Matches**: Sports matches with scores, status, and timing
- **Odds**: Betting odds for different markets and selections
- **Betslip**: User's betting selections before placing bets
- **Bets**: Placed bets with stakes and potential winnings
- **Casino Games**: Casino game catalog with live game support
- **Winners**: Recent winner showcase for promotional purposes

### Core Features
1. **Sports Betting**: Live and upcoming match betting with real-time odds
2. **Betslip Management**: Add/remove selections, calculate potential winnings
3. **Live Matches**: Real-time match updates with live betting
4. **Casino Games**: Integration with casino game providers
5. **Winner Showcase**: Display recent big winners for social proof
6. **Responsive Design**: Mobile-first approach with desktop optimization

### API Endpoints
- `GET /api/sports` - List all sports with event counts
- `GET /api/matches` - All matches with team and sport information
- `GET /api/matches/live` - Currently live matches
- `GET /api/matches/upcoming` - Upcoming matches
- `GET /api/matches/:id/odds` - Odds for a specific match
- `GET /api/casino/games` - Casino games catalog
- `GET /api/winners` - Recent winners for showcase

## Data Flow

1. **Frontend State Management**:
   - TanStack Query manages server state with automatic caching
   - Zustand handles betslip state (selections, stakes, calculations)
   - React hooks manage local component state

2. **API Communication**:
   - Frontend makes HTTP requests to Express API
   - API routes query PostgreSQL via Drizzle ORM
   - Responses are cached by TanStack Query for performance

3. **Database Operations**:
   - Drizzle ORM provides type-safe database queries
   - PostgreSQL stores all application data
   - Database schema defined in shared package for consistency

## External Dependencies

### Frontend Dependencies
- **@radix-ui/***: Accessible UI component primitives
- **@tanstack/react-query**: Server state management
- **wouter**: Lightweight routing
- **zustand**: Client state management
- **tailwindcss**: Utility-first CSS framework
- **date-fns**: Date manipulation utilities

### Backend Dependencies
- **drizzle-orm**: Type-safe ORM for PostgreSQL
- **@neondatabase/serverless**: Serverless PostgreSQL client
- **express**: Web application framework
- **connect-pg-simple**: PostgreSQL session store

### Development Dependencies
- **vite**: Fast build tool and dev server
- **typescript**: Type checking and compilation
- **drizzle-kit**: Database migration and introspection tools

## Deployment Strategy

### Development Environment
- **Frontend**: Vite dev server with HMR
- **Backend**: tsx for TypeScript execution with auto-restart
- **Database**: Neon serverless PostgreSQL
- **Development Tools**: Replit integration with cartographer plugin

### Production Build
- **Frontend**: Static files built with Vite to `dist/public`
- **Backend**: Bundled with esbuild to `dist/index.js`
- **Database**: Drizzle migrations applied via `db:push` command
- **Environment**: NODE_ENV=production with optimized builds

### Key Configuration Files
- **`drizzle.config.ts`**: Database connection and migration settings
- **`tailwind.config.ts`**: Tailwind CSS configuration with MSport theming
- **`vite.config.ts`**: Frontend build configuration with aliases
- **`tsconfig.json`**: TypeScript configuration for monorepo
- **`components.json`**: shadcn/ui component configuration

### Database Management
- Migrations stored in `./migrations` directory
- Schema defined in `shared/schema.ts` using Drizzle
- Connection via DATABASE_URL environment variable
- PostgreSQL dialect with decimal precision for monetary values

The application follows a clean separation of concerns with shared types between frontend and backend, comprehensive error handling, and optimized performance through caching and efficient state management.
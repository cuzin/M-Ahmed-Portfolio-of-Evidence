# Portfolio Application

## Overview

This is a full-stack personal portfolio web application built with React and Express, featuring Replit authentication for secure access. The application showcases professional experience, technical skills, education, and a comprehensive career overview. It uses a modern tech stack with TypeScript, Vite for frontend tooling, and PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, configured to serve from the `client` directory
- Wouter for client-side routing (lightweight alternative to React Router)
- Build output configured to `dist/public`

**UI Component Library**
- Shadcn/ui components with Radix UI primitives for accessible, headless components
- Tailwind CSS v4 (using `@tailwindcss/vite` plugin) for utility-first styling
- Custom theme using CSS variables for colors and spacing
- "New York" style variant with neutral base color
- Typography: Space Grotesk for headings, Inter for body text

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- Custom hooks pattern (`useAuth`) for encapsulating authentication logic
- Local component state with React hooks

**Data Visualization**
- Recharts library for charts (radar charts, bar charts) displaying competency matrices and skill levels

**Animation**
- Framer Motion for page transitions and UI animations

**Routing Strategy**
- Public landing page for unauthenticated users with sign-in prompt
- Protected portfolio page requiring authentication
- 404 fallback page
- Authentication check on load with loading state

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- HTTP server created with Node's built-in `http` module
- Middleware: JSON body parsing with raw body preservation for webhooks
- Development mode uses Vite middleware for HMR (Hot Module Replacement)
- Production mode serves static files from `dist/public`

**Authentication System**
- OpenID Connect (OIDC) authentication via Replit Auth
- Passport.js integration with `openid-client` strategy
- Session-based authentication with PostgreSQL session store
- Session configuration: 7-day TTL, secure cookies, HTTP-only cookies
- User profile syncing on login with token refresh capability

**API Structure**
- RESTful endpoint: `/api/auth/user` for fetching authenticated user data
- Authentication middleware (`isAuthenticated`) protects endpoints
- Centralized error handling and request logging

**Build Process**
- esbuild bundles server code into single `dist/index.cjs` file
- Selective bundling: frequently-used dependencies are bundled, others externalized
- Vite builds client assets separately
- Custom build script orchestrates both builds

### Data Storage

**Database**
- PostgreSQL via Neon serverless driver with WebSocket support
- Drizzle ORM for type-safe database operations and schema management
- Schema location: `shared/schema.ts`

**Schema Design**
- `sessions` table: Stores Express session data (required for Replit Auth)
  - Fields: sid (primary key), sess (JSONB), expire (timestamp with index)
- `users` table: Stores user profile information
  - Fields: id (UUID primary key), email (unique), firstName, lastName, profileImageUrl, createdAt, updatedAt
  - Upsert pattern for user synchronization on login

**Data Access Layer**
- DatabaseStorage class implements IStorage interface
- Methods: `getUser(id)`, `upsertUser(userData)`
- Separation of concerns: database logic isolated from business logic

### External Dependencies

**Required Services**
- PostgreSQL database (Neon serverless recommended)
  - Environment variable: `DATABASE_URL`
  - Used for both application data and session storage
- Replit authentication service
  - Environment variables: `REPL_ID`, `ISSUER_URL`, `SESSION_SECRET`
  - OIDC discovery endpoint cached for 1 hour

**Third-Party Integrations**
- Replit Vite plugins (development only):
  - Runtime error modal overlay
  - Cartographer for code navigation
  - Dev banner
- Custom Vite plugin for meta image updates (OpenGraph/Twitter cards)
- Google Fonts CDN for typography (Inter, Space Grotesk)

**Asset Management**
- Static assets served from `client/public`
- OpenGraph image support (PNG, JPG, or JPEG formats)
- Favicon support
- Attached assets directory aliased as `@assets`

**Key Dependencies**
- UI: @radix-ui components, lucide-react icons, recharts, framer-motion
- Forms: react-hook-form with @hookform/resolvers
- Validation: zod, drizzle-zod
- Database: drizzle-orm, @neondatabase/serverless
- Authentication: passport, openid-client, express-session, connect-pg-simple
- Utilities: date-fns, nanoid, memoizee
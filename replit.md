# PumpWallet - Crypto Wallet & Token Launchpad

## Overview

PumpWallet is a crypto wallet application with built-in token launch capabilities. It enables users to create, trade, and manage cryptocurrency tokens with real-time price charts and live updates. The platform combines wallet functionality with a token launchpad, allowing users to both launch their own tokens and trade existing ones in a single interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for client-side routing, providing a lightweight alternative to React Router.

**UI Component Library**: shadcn/ui components based on Radix UI primitives, configured with the "new-york" style variant. Components follow a consistent design system with custom CSS variables for theming and dark mode support.

**Design System**: 
- Typography uses Inter for UI/data, Space Grotesk for headings, and JetBrains Mono for addresses
- Tailwind CSS for styling with custom configuration for colors, spacing, and borders
- Design guidelines emphasize financial clarity, real-time feedback, and progressive disclosure
- Inspired by Phantom Wallet, Pump.fun, and Uniswap interfaces

**State Management**: 
- TanStack Query (React Query) for server state and data fetching
- Local React state for UI interactions
- LocalStorage for wallet address and balance persistence

**Form Handling**: React Hook Form with Zod validation for type-safe form schemas.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**Development vs Production**: Separate entry points (`index-dev.ts` and `index-prod.ts`). Development mode integrates Vite middleware for HMR and uses live reloading. Production mode serves static files from the build directory.

**API Design**: RESTful API with resource-based endpoints (`/api/tokens`, `/api/transactions`, `/api/portfolio`).

**Real-time Communication**: WebSocket server for live price updates and token feed streaming.

**Storage Layer**: Currently using in-memory storage (`MemStorage` class) with a well-defined `IStorage` interface. The interface supports future migration to persistent storage without changing business logic.

### Data Storage Solutions

**Current Implementation**: In-memory storage with seed data for development and demonstration purposes.

**Database Schema**: Drizzle ORM schema defined for PostgreSQL with three main tables:
- `tokens`: Token information including price, market cap, volume, and creator
- `transactions`: Buy/sell transaction history
- `holdings`: User token balances by wallet address

**Migration Strategy**: Drizzle Kit configured for schema migrations. The storage interface abstraction allows seamless transition from in-memory to PostgreSQL without changing application logic.

### Authentication and Authorization

**Wallet-Based Authentication**: No traditional user accounts. Authentication is based on wallet addresses (currently mock addresses in development).

**Future Consideration**: The architecture supports integration with crypto wallet providers (Phantom, MetaMask) through the wallet connection dialog interface.

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives for accessible, unstyled components
- Recharts for price chart visualization
- Embla Carousel for carousel functionality
- cmdk for command palette interfaces

**Database & ORM**:
- Drizzle ORM for type-safe database queries
- @neondatabase/serverless for PostgreSQL connection (configured but not yet implemented)
- connect-pg-simple for session store (prepared for future use)

**Development Tools**:
- Replit-specific plugins for development banner and cartographer
- Runtime error overlay for better debugging

**Styling**:
- Tailwind CSS for utility-first styling
- class-variance-authority for component variant management
- Google Fonts (Inter, Space Grotesk, JetBrains Mono)

**Form & Validation**:
- Zod for schema validation
- React Hook Form for form state management
- @hookform/resolvers for integrating Zod with React Hook Form

**Date Handling**: date-fns for date formatting and manipulation

**WebSocket**: ws library for real-time price updates

The application is designed with modularity in mind, using clear separation between frontend and backend concerns, and maintaining flexibility for future enhancements such as real wallet integration and persistent database storage.
# Overview

MyCareerMap is a web-based career guidance platform that helps students discover career paths through psychometric assessments, skill evaluation, and personalized roadmaps. The application provides an interactive dashboard where users can take assessments, explore career matches, track their skills development, and follow structured learning roadmaps to achieve their career goals.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI
- **State Management**: React Query (@tanstack/react-query) for server state management and React hooks for local state
- **UI Components**: Radix UI primitives through shadcn/ui for accessibility and consistency

**Key Design Decisions**:
- Single-page application with component-based architecture
- Responsive design targeting both desktop and mobile browsers
- Real-time data fetching with automatic caching and background updates
- Modular component structure separating layout, pages, and reusable UI elements

## Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful endpoints with consistent JSON responses
- **Development Server**: Custom Vite integration for hot module replacement
- **Error Handling**: Centralized error middleware with structured error responses
- **Logging**: Request/response logging with timing metrics for API endpoints

**Key Design Decisions**:
- Middleware-based request processing pipeline
- Separation of concerns with dedicated storage layer abstraction
- Development-optimized setup with integrated frontend serving

## Data Storage Solutions

**ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL with Neon Database for cloud hosting
- **Schema Design**: Relational model with users, careers, skills, assessments, and progress tracking
- **Migrations**: Drizzle Kit for schema migrations and database management

**Data Models**:
- Users with profile information and streak tracking
- Careers with skill requirements and market data
- Skills with categorization and descriptions
- Assessments with questions, answers, and computed results
- User progress tracking through skills, matches, and roadmaps

## Authentication and Authorization

**Current Implementation**: Demo user system for rapid prototyping
- **Session Management**: Placeholder for future session-based authentication
- **User Context**: Query-based user data fetching with React Query caching

**Future Considerations**: Ready for integration with proper authentication providers

## External Dependencies

**Core Framework Dependencies**:
- **@neondatabase/serverless**: PostgreSQL database connectivity for serverless environments
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing library
- **drizzle-orm**: Type-safe ORM for database operations

**UI and Styling**:
- **@radix-ui/***: Accessible UI primitives for complex components
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for managing component variants
- **lucide-react**: Icon library for consistent iconography

**Development Tools**:
- **vite**: Fast build tool and development server
- **tsx**: TypeScript execution for server-side development
- **@replit/vite-plugin-runtime-error-modal**: Development error handling

**Assessment and Analytics**:
- **date-fns**: Date manipulation for progress tracking
- **embla-carousel-react**: Interactive component for showcasing content

The architecture prioritizes rapid development and deployment while maintaining scalability for future enhancements like AI-powered recommendations and advanced analytics.
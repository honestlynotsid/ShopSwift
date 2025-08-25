# E-commerce Website

## Overview

ShopFlow is a modern, fully responsive e-commerce website built with React.js and TypeScript. The application provides a complete shopping experience with product browsing, cart management, and checkout functionality. It features a clean, user-friendly interface optimized for both desktop and mobile devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React.js with TypeScript for type safety and better development experience
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Server**: Express.js with TypeScript for API endpoints
- **Data Layer**: In-memory storage implementation with interface for future database integration
- **Session Management**: Browser localStorage for cart session persistence
- **API Design**: RESTful endpoints for products, categories, cart operations, and orders

### Database Schema
- **Products**: Complete product information including pricing, images, categories, ratings
- **Categories**: Product categorization with icons for navigation
- **Cart Items**: Session-based cart management with product associations
- **Orders**: Order tracking with customer information and shipping details
- **Users**: Basic user authentication structure (prepared for future implementation)

### Component Architecture
- **Layout Components**: Reusable header and footer with responsive navigation
- **Product Components**: Product cards, filters, and detail views with grid/list view options
- **Cart Components**: Shopping cart sidebar and cart item management
- **Modal Components**: Quick view and checkout modals for enhanced UX
- **UI Components**: Comprehensive component library based on Radix UI primitives

### Data Management
- **Query Client**: Centralized API request handling with automatic caching and error management
- **Custom Hooks**: Specialized hooks for cart operations, mobile detection, and toast notifications
- **Type Safety**: Shared TypeScript schemas between frontend and backend using Drizzle-Zod

### Development Environment
- **Hot Reload**: Vite dev server with instant updates during development
- **TypeScript**: Strict type checking across the entire application
- **Path Aliases**: Organized imports with @ aliases for cleaner code structure
- **Error Handling**: Runtime error overlay for development debugging

## External Dependencies

### UI and Styling
- **@radix-ui/react-***: Accessible UI primitives for complex components
- **tailwindcss**: Utility-first CSS framework for responsive design
- **class-variance-authority**: Type-safe variant handling for component styling
- **lucide-react**: Modern icon library for consistent iconography

### State and Data Management
- **@tanstack/react-query**: Server state management with caching and synchronization
- **@hookform/resolvers**: Form validation with React Hook Form integration
- **zod**: Runtime type validation for form data and API responses

### Database and ORM
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-zod**: Integration between Drizzle schema and Zod validation

### Development Tools
- **wouter**: Lightweight routing library for single-page applications
- **date-fns**: Date utility library for formatting and manipulation
- **nanoid**: Secure URL-friendly unique ID generator for sessions

### Build and Development
- **vite**: Fast build tool with hot module replacement
- **typescript**: Static type checking for improved code quality
- **esbuild**: Fast JavaScript bundler for production builds
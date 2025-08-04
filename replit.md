# Overview

This is a Java educational platform built as a full-stack web application that provides an interactive coding environment for students to learn Object-Oriented Programming concepts. The application features a Monaco-based code editor with Java syntax highlighting, real-time compilation and execution, step-by-step guidance, and progress tracking. Students can write Java code, receive immediate feedback, and track their learning progress through a structured lab exercise focused on creating a Student class with proper OOP principles.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern component-based UI using React 18 with TypeScript for type safety
- **Vite Build System**: Fast development server and optimized production builds
- **Shadcn/UI + Radix Components**: Comprehensive UI component library with accessibility features
- **TailwindCSS**: Utility-first CSS framework with custom educational theme colors
- **Monaco Editor**: Full-featured code editor with Java syntax highlighting and IntelliSense
- **React Query**: Server state management for API calls and caching
- **Wouter**: Lightweight client-side routing

## Backend Architecture
- **Express.js**: RESTful API server with TypeScript support
- **Modular Service Architecture**: Separated concerns with dedicated services for Java compilation and storage
- **Java Compiler Service**: Server-side Java code compilation and execution using child processes
- **Memory Storage Layer**: In-memory data storage with interface for future database integration
- **Error Handling**: Centralized error handling with structured error responses

## Data Storage Solutions
- **Drizzle ORM**: Type-safe SQL query builder configured for PostgreSQL
- **PostgreSQL Schema**: Database tables for code submissions and lab progress tracking
- **Memory Storage Implementation**: Current in-memory storage with database-ready interface
- **Migration System**: Database schema versioning with Drizzle Kit

## Authentication and Authorization
- **Session-Based Architecture**: Prepared for session management with connect-pg-simple
- **Guest Mode**: Currently supports guest users with plans for full authentication
- **Student Identification**: Basic student name tracking for progress association

## External Service Integrations
- **Neon Database**: PostgreSQL hosting service integration via @neondatabase/serverless
- **Java Runtime**: System Java compiler and runtime for code execution
- **File System**: Temporary file management for Java compilation process
- **Replit Integration**: Development environment optimizations and error overlay

## Key Design Patterns
- **Repository Pattern**: Storage interface abstraction for flexible data layer switching
- **Service Layer**: Business logic separation in dedicated service classes
- **Factory Pattern**: Component creation and configuration management
- **Observer Pattern**: Real-time progress tracking and step validation
- **Strategy Pattern**: Multiple validation strategies for different learning objectives

## Performance Optimizations
- **Code Splitting**: Component-level code splitting with React.lazy
- **Asset Optimization**: Tailwind CSS purging and Vite's built-in optimizations
- **Query Caching**: React Query caching for reduced API calls
- **Memory Management**: Cleanup of temporary compilation files and processes

# External Dependencies

## Database & Storage
- **@neondatabase/serverless**: PostgreSQL serverless database driver
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migration and introspection tools
- **connect-pg-simple**: PostgreSQL session store for Express

## UI & Styling
- **@radix-ui/react-***: Comprehensive accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Modern icon library
- **class-variance-authority**: Component variant management
- **monaco-editor**: Visual Studio Code editor for the web

## State Management & API
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation and schema definition

## Development & Build
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **esbuild**: Fast JavaScript bundler for production
- **@replit/vite-plugin-***: Replit-specific development enhancements

## Runtime & Processing
- **express**: Web application framework
- **tsx**: TypeScript execution for development
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
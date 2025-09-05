# Overview

KrishiMitra is an AI-powered mobile agricultural advisory application designed to help small farmers in India make better farming decisions. The app provides multilingual support, voice interaction, image-based disease detection, real-time weather alerts, and market price information. Built as a Progressive Web App (PWA), it combines modern web technologies with AI capabilities to deliver localized, actionable farming advice through an intuitive mobile interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing without unnecessary complexity
- **UI Framework**: Tailwind CSS with shadcn/ui components for consistent, accessible design
- **State Management**: React Query (TanStack Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds
- **PWA Support**: Configured for mobile-first experience with offline capabilities

## Backend Architecture
- **Runtime**: Node.js with Express.js for RESTful API endpoints
- **Language**: TypeScript throughout for consistency and type safety
- **Storage Strategy**: In-memory storage with interface abstraction for easy database migration
- **File Handling**: Multer for image uploads with memory storage and size limits
- **Development Integration**: Vite middleware for seamless full-stack development

## Data Management
- **ORM**: Drizzle ORM configured for PostgreSQL with migration support
- **Schema Definition**: Shared schema definitions between client and server
- **Validation**: Zod schemas for runtime type validation and API safety
- **Session Management**: UUID-based session tracking stored in localStorage

## Core Features Implementation
- **Voice Processing**: Web Speech API integration with fallback audio recording
- **Image Analysis**: Camera access through MediaDevices API for crop disease detection
- **Real-time Data**: Weather and market price fetching with caching strategies
- **Multilingual Support**: English and Hindi language switching throughout the interface
- **Responsive Design**: Mobile-first approach with touch-optimized interactions

## AI Integration Architecture
- **Primary AI Service**: OpenAI GPT-5 for natural language processing and agricultural advice
- **Image Analysis**: AI-powered crop disease detection from uploaded images
- **Voice Transcription**: Audio-to-text conversion for voice interactions
- **Context Awareness**: Conversation history and user session context for personalized responses

# External Dependencies

## Core AI Services
- **OpenAI API**: GPT-5 for chat responses, image analysis, and audio transcription
- **Configuration**: Environment-based API key management with fallback handling

## Weather Data
- **OpenWeatherMap API**: Current weather, forecasts, and agricultural alerts
- **Fallback Strategy**: Static weather data when API is unavailable
- **Location-based**: Geolocation-aware weather information

## Market Data
- **Data.gov.in APIs**: Agricultural market prices and trends (when available)
- **AGMARKNET Integration**: Government agricultural market data
- **Fallback Data**: Realistic sample market prices for development and testing

## Database Infrastructure
- **Neon Database**: Serverless PostgreSQL for production deployment
- **Connection Management**: Environment-based database URL configuration
- **Migration System**: Drizzle Kit for schema management and database updates

## Development Tools
- **Replit Integration**: Development environment optimization with error overlays
- **Cartographer Plugin**: Enhanced debugging and development experience
- **Hot Reload**: Vite HMR for rapid development cycles

## UI Component Libraries
- **Radix UI**: Accessible, unstyled component primitives
- **Lucide React**: Consistent icon system throughout the application
- **Class Variance Authority**: Type-safe CSS class composition
- **React Hook Form**: Form handling with validation support

## Media Processing
- **Web APIs**: Camera, microphone, and file handling through native browser APIs
- **Audio Processing**: MediaRecorder for voice input capture
- **Image Handling**: Canvas-based image processing and compression
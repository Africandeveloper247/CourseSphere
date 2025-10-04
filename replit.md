# EduLearn - Online Learning Platform

## Overview

EduLearn is a functional e-learning web app prototype that allows users to browse courses, view course details, and mark courses as completed. The application is built as a single-page application (SPA) using vanilla JavaScript, HTML, and CSS, with no backend server. The platform features a professional landing page, user authentication (client-side with localStorage), course browsing with 6 sample courses, detailed course views with lesson lists, enrollment functionality, completion tracking, and a personalized dashboard showing progress statistics.

## Recent Changes (October 4, 2025)

- Added professional landing page with hero section, feature highlights, stats, and call-to-action buttons
- Updated navigation flow: visitors see landing page first, then can sign up or login
- Created complete e-learning platform prototype with user authentication
- Implemented course catalog with 6 diverse courses (Web Dev, Python, Data Science, Digital Marketing, Mobile Dev, Graphic Design)
- Added detailed course view showing instructor, duration, level, and lesson list
- Implemented enrollment and course completion functionality
- Created user dashboard with progress statistics (total enrolled, in progress, completed)
- Fixed course list re-rendering issue to ensure status badges update immediately after enrollment or completion
- All data persists in localStorage for demonstration purposes

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Single-Page Application (SPA) Pattern**
- The application uses a page-based routing system managed entirely in JavaScript
- Multiple "pages" (auth, courses, dashboard) are toggled by adding/removing CSS classes
- Navigation is handled through data attributes and event delegation
- **Rationale**: Provides a smooth user experience without page reloads while maintaining simplicity without a framework
- **Pros**: Fast navigation, simple implementation, no build tools required
- **Cons**: Limited scalability, client-side only state management

**Component Structure**
- Landing page with hero section, features showcase, stats, and CTAs
- Authentication page with login/signup forms
- Course listing page displaying available courses
- Course detail page with lesson list and enrollment/completion actions
- Dashboard page showing enrolled courses and progress
- **Rationale**: Logical separation of concerns matching user workflows
- **Pros**: Clear user journeys, easy to understand and maintain
- **Cons**: All logic in a single script.js file may become unwieldy as the app grows

### Data Storage

**Client-Side Storage Only (LocalStorage)**
- User authentication state stored in browser's localStorage
- Course enrollment data persisted in localStorage
- Lesson progress tracked in localStorage
- **Rationale**: Simple implementation for prototype/demo purposes without backend infrastructure
- **Pros**: Zero server costs, instant setup, works offline
- **Cons**: Data is not persistent across devices, no data security, limited storage capacity, easily manipulated by users
- **Alternative Considered**: Backend database (not implemented) - would provide data persistence, security, and multi-device sync

**In-Memory Data (JavaScript Objects)**
- Sample course catalog defined as JavaScript arrays/objects in script.js
- **Rationale**: Quick prototyping without database setup
- **Pros**: Immediate availability, easy to modify
- **Cons**: Data resets on page refresh (except user progress in localStorage), not scalable

### Authentication & Authorization

**Client-Side Authentication (Simulated)**
- Login/signup forms with basic validation
- User credentials stored in localStorage
- No actual password hashing or security
- Session management via localStorage flags
- **Rationale**: Demonstration purposes only, showing UI/UX flows
- **Pros**: Simple to implement, demonstrates user flows
- **Cons**: Completely insecure, not suitable for production, no real authentication
- **Production Alternative**: Should implement server-side authentication with JWT tokens, password hashing (bcrypt), and secure session management

### Styling & UI

**Custom CSS with CSS Variables**
- Design system using CSS custom properties for theming
- Responsive design principles (viewport meta tag present)
- BEM-like class naming conventions
- **Rationale**: Full control over styling, no framework overhead
- **Pros**: Lightweight, customizable, no dependencies
- **Cons**: More manual work for complex UI components

## External Dependencies

### Development Server

**http-server (npm package)**
- Simple zero-configuration HTTP server for serving static files
- Used for local development
- **Purpose**: Serves the HTML/CSS/JS files during development
- **Why Chosen**: Lightweight, no configuration needed, perfect for static sites

### Current State

**No Backend Server**
- Application is entirely client-side
- No API endpoints currently exist
- No real-time features

**No Database**
- All data is either hardcoded or stored in browser localStorage
- No persistent data layer across sessions or devices

**No Third-Party Integrations**
- No external APIs consumed
- No authentication providers (OAuth, etc.)
- No payment processing
- No analytics or monitoring tools

### Future Architecture Considerations

To make this production-ready, the following would be needed:

1. **Backend Server**: Node.js/Express or similar to handle API requests
2. **Database**: PostgreSQL, MongoDB, or similar for persistent data storage
3. **Real Authentication**: JWT-based authentication with secure password storage
4. **API Layer**: RESTful or GraphQL API for course management, user progress, enrollment
5. **File Storage**: Cloud storage (S3, Cloudinary) for course materials, videos, images
6. **Payment Integration**: Stripe or similar if courses require payment
7. **Email Service**: SendGrid, Mailgun for notifications and password resets
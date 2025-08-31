# 🚀 TechBlast Frontend - Project Structure

## 📁 Project Architecture

```
src/
├── components/                    # Reusable UI Components
│   ├── common/                   # Shared components across the app
│   │   ├── Navbar.tsx           # Navigation component
│   │   └── Navbar.css           # Navigation styles
│   ├── forms/                   # Form-related components
│   │   └── RegistrationForm.tsx # Event registration form
│   ├── admin/                   # Admin-only components
│   │   ├── Admin.tsx           # Admin login/auth
│   │   ├── Admin.css           # Admin styles
│   │   ├── Dashboard.tsx       # Admin dashboard
│   │   ├── AddEvent.tsx        # Add new events
│   │   ├── AddEvent.css        # Add event styles
│   │   ├── ViewRegistrations.tsx # View event registrations
│   │   └── ViewRegistrations.css # Registration view styles
│   └── index.ts                # Component exports
├── pages/                       # Page-level components
│   ├── user/                   # User-facing pages
│   │   ├── Events.tsx          # Events listing page
│   │   ├── Events.css          # Events page styles
│   │   ├── EventDetails.tsx    # Individual event details
│   │   ├── EventDetail.css     # Event detail styles
│   │   ├── Home.tsx            # Home page
│   │   └── Home.css            # Home page styles
│   ├── admin/                  # Admin pages (future use)
│   ├── Feedback.tsx            # Feedback page
│   ├── Feedback.css            # Feedback styles
│   ├── CustomerSupport.tsx     # Customer support page
│   ├── CustomerSupport.css     # Support styles
│   ├── TransportDetails.tsx    # Transport information
│   ├── TransportDetails.css    # Transport styles
│   └── index.ts                # Page exports
├── hooks/                      # Custom React hooks
│   └── useEvents.ts            # Events management hook
├── context/                    # React Context providers
│   └── AppContext.tsx          # Global app state
├── services/                   # API and external services
│   └── eventService.ts         # Event-related API calls
├── types/                      # TypeScript type definitions
│   └── index.ts                # All type definitions
├── assets/                     # Static assets
│   └── react.svg               # React logo
├── styles/                     # Global styles
│   ├── App.css                 # Main app styles
│   └── index.css               # Root styles
├── App.tsx                     # Main App component
├── AppRoutes.tsx               # Route definitions
├── main.tsx                    # App entry point
└── vite-env.d.ts              # Vite type definitions
```

## 🎯 Architecture Principles

### **Path Aliases with @ Symbol**
All imports use the `@` symbol to reference the `src` directory:

```typescript
// ✅ Clean imports with @ alias
import { Navbar } from '@/components';
import { useApp } from '@/context/AppContext';
import type { Event } from '@/types';
import { useEvents } from '@/hooks/useEvents';

// ❌ Old relative imports (avoid)
import { Navbar } from '../../../components/common/Navbar';
import { useApp } from '../../context/AppContext';
```

### **Configuration Files**
- **vite.config.ts**: Path alias configuration
- **tsconfig.app.json**: TypeScript path mapping
- **Automatic IDE support**: IntelliSense and auto-completion

### **Separation of Concerns**
- **Components**: Reusable UI elements
- **Pages**: Route-level components that compose other components
- **Hooks**: Shared logic and state management
- **Services**: External API interactions
- **Types**: TypeScript definitions

### **Feature-Based Organization**
- **Admin**: All admin-related functionality grouped together
- **User**: All user-facing components in dedicated folders
- **Common**: Shared components used across features

## 📦 Key Components

### **Navigation (Navbar)**
- **Location**: `src/components/common/Navbar.tsx`
- **Purpose**: Conditional navigation based on user/admin context
- **Features**: Route-based active states, responsive design

### **Events System**
- **Events Page**: `src/pages/user/Events.tsx` - Main events listing
- **Event Details**: `src/pages/user/EventDetails.tsx` - Individual event view
- **Registration**: `src/components/forms/RegistrationForm.tsx` - Event registration

### **Admin Panel**
- **Dashboard**: `src/components/admin/Dashboard.tsx` - Admin overview
- **Add Event**: `src/components/admin/AddEvent.tsx` - Create new events
- **View Registrations**: `src/components/admin/ViewRegistrations.tsx` - Manage registrations

### **Support Pages**
- **Feedback**: `src/pages/Feedback.tsx` - User feedback system
- **Customer Support**: `src/pages/CustomerSupport.tsx` - Support tickets and FAQ
- **Transport**: `src/pages/TransportDetails.tsx` - Transportation information

## 🔧 State Management

### **App Context** (`src/context/AppContext.tsx`)
- Global application state
- Event caching with localStorage
- User authentication state
- Centralized state updates

### **Custom Hooks** (`src/hooks/`)
- **useEvents**: Event loading and management
- Reusable stateful logic
- API interaction abstractions

## 🎨 Styling Strategy

### **Component-Level Styles**
- Each component has its own CSS file
- Scoped styling to prevent conflicts
- Consistent naming conventions

### **Global Styles** (`src/styles/`)
- **App.css**: Main application styles
- **index.css**: Root and global styles
- CSS variables for consistent theming

## 🚀 Routing Structure

```typescript
/ (Home)                    → Events Page
/events                     → Events Page  
/events/:eventId           → Event Details
/feedback                  → Feedback Page
/customer-support          → Customer Support
/transport-details         → Transport Details
/admin                     → Admin Login
/dashboard                 → Admin Dashboard
/add-event                 → Add New Event
/view-registrations        → View Registrations
```

## 📱 Responsive Design

- **Mobile-first approach**
- **Flexible grid systems**
- **Responsive typography**
- **Touch-friendly interfaces**

## 🔐 Security & Performance

- **Type safety** with TypeScript
- **Component-based architecture** for reusability
- **Lazy loading** for optimal performance
- **Cached data** with localStorage integration

## 🛠️ Development Guidelines

### **Adding New Components**
1. Place in appropriate folder (`components/` vs `pages/`)
2. Include TypeScript types
3. Add to relevant index.ts for exports
4. Follow existing naming conventions

### **Adding New Pages**
1. Create in `src/pages/` with appropriate subfolder
2. Add route to `AppRoutes.tsx`
3. Update navigation in `Navbar.tsx` if needed
4. Export from `src/pages/index.ts`

### **Styling Best Practices**
1. Use component-specific CSS files
2. Follow BEM or similar naming convention
3. Leverage CSS variables for consistency
4. Ensure responsive design

This structure provides a scalable, maintainable foundation for the TechBlast frontend application! 🎉

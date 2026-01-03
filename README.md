# Pizza Lab

A modern, fully-featured pizza ordering application built with React 19, TypeScript, and Redux Toolkit. This project demonstrates advanced frontend development concepts including state management, routing, and payment processing.

## 🍕 Features

- **Interactive Menu**: Browse and customize pizza selections with real-time pricing
- **Shopping Cart**: Add, remove, and modify items with quantity controls
- **Secure Checkout**: Complete payment processing with credit card validation
- **Order Management**: Track order history and status
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Persistent State**: Cart and order data preserved across sessions

## 🛠️ Tech Stack

### Core Technologies

- **React 19** - Latest React version with cutting-edge features
- **TypeScript 5.9** - Type-safe JavaScript development
- **Vite 7.2** - Fast build tool and development server
- **Redux Toolkit** - State management with Redux and RTK Query
- **React Router 7** - Client-side routing with modern hooks
- **Redux Persist** - State persistence across browser sessions

### UI & Styling

- **Tailwind CSS 4.1** - Utility-first CSS framework
- **DaisyUI 5.5** - Component library built on Tailwind CSS
- **Framer Motion 12** - Animation library for smooth transitions
- **CSS Modules** - Scoped styling for components

### Payment & Forms

- **react-credit-cards-2** - Beautiful credit card component
- **payment** - Credit card validation library

### Development Tools

- **ESLint 9.39** - Code linting and formatting
- **TypeScript ESLint** - TypeScript-specific linting rules
- **Git Hooks** - Pre-commit quality checks

## 🚀 Getting Started

### Prerequisites

- Node.js 24.10.0 or higher
- npm 11.7.0 or higher

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd simple-pizza
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5174`

## 📜 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Footer.tsx      # Application footer
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Landing page hero section
│   ├── MenuItem.tsx    # Individual menu item component
│   └── ...
├── pages/              # Route-based page components
│   ├── Home.tsx        # Landing page
│   ├── Menu.tsx        # Pizza menu page
│   ├── Cart.tsx        # Shopping cart
│   ├── Checkout.tsx    # Payment and order confirmation
│   └── Order.tsx       # Order details page
├── store/              # Redux store configuration
│   ├── store.ts        # Main store setup with persistence
│   ├── cartSlice.ts    # Cart state management
│   ├── ordersSlice.ts  # Order history management
│   └── hooks.ts        # Typed Redux hooks
├── utils/              # Utility functions
│   ├── card-utils.ts   # Payment card validation
│   ├── order-utils.ts  # Order processing helpers
│   └── price-utils.ts  # Price calculations
├── data/               # Static data
│   └── menu-items.ts   # Pizza menu data
└── hooks/              # Custom React hooks
    └── useKeyPress.ts  # Keyboard event handling
```

## 🎯 Key Concepts Demonstrated

### State Management

- Redux Toolkit for predictable state updates
- Redux Persist for data persistence
- Typed selectors and actions with TypeScript
- Middleware configuration for serialization

### Modern React Patterns

- Functional components with hooks
- Custom hooks for reusable logic
- Context API for theme and settings
- Error boundaries for graceful error handling

### Performance Optimization

- Code splitting with React.lazy
- Image optimization with WebP format
- Bundle analysis and optimization
- Efficient re-rendering patterns

### Accessibility

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility

## 🌟 Advanced Features

### Payment Processing

- Real-time credit card validation
- Secure payment form implementation
- Card type detection and formatting
- Expiration date validation

### Responsive Design

- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Progressive enhancement

### Developer Experience

- Hot module replacement
- TypeScript strict mode
- Comprehensive error handling
- Development tools integration

## 📦 Deployment

The project is configured for easy deployment:

### Production Build

```bash
npm run build
```

## 👨‍💻 Author

**Maxim Dudaryonok**

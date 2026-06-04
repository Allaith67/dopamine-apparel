# Dopamine Apparel - E-Commerce Platform

A professional, high-performance e-commerce website built with modern web technologies. Features a minimalist brutalism design with black and white aesthetic, gold accents, and interactive animations.

## 🎯 Project Overview

Dopamine Apparel is a full-stack e-commerce platform designed for fashion retailers. It showcases a curated collection of apparel with an elegant, minimalist interface inspired by luxury fashion brands. The platform includes user authentication, shopping cart management, secure checkout, and advanced features like virtual try-on technology.

### Key Features

- **Minimalist Brutalism Design** - Clean black and white aesthetic with gold accents (#D4AF37)
- **Product Catalog** - Browse products by category with smooth filtering
- **User Authentication** - Secure OAuth-based login system
- **Shopping Cart** - Add/remove items with real-time updates
- **Checkout System** - Multiple payment methods (Google Pay, Apple Pay, Card)
- **Order Management** - Track orders and view order history
- **Virtual Try-On** - AI-powered clothing preview feature
- **User Profiles** - Manage addresses and account information
- **Admin Panel** - Manage bank account information
- **Responsive Design** - Works seamlessly on desktop and mobile

## 📁 Project Structure

```
dopamine-apparel-web/
├── client/                          # Frontend (React 19 + Tailwind 4)
│   ├── src/
│   │   ├── pages/                  # Page components
│   │   │   ├── Home.tsx            # Landing page with product catalog
│   │   │   ├── Account.tsx         # User profile and addresses
│   │   │   ├── Checkout.tsx        # Payment checkout page
│   │   │   ├── Orders.tsx          # Order history
│   │   │   ├── VirtualTryOn.tsx    # Virtual try-on feature
│   │   │   ├── AdminPanel.tsx      # Admin dashboard
│   │   │   └── NotFound.tsx        # 404 page
│   │   ├── components/             # Reusable UI components
│   │   │   ├── Header.tsx          # Navigation header
│   │   │   ├── Footer.tsx          # Footer
│   │   │   ├── HeroSection.tsx     # Hero banner
│   │   │   ├── ProductCard.tsx     # Product card component
│   │   │   ├── ProductsGrid.tsx    # Products grid layout
│   │   │   ├── AuthDialog.tsx      # Login dialog
│   │   │   ├── DashboardLayout.tsx # Dashboard layout wrapper
│   │   │   ├── Map.tsx             # Google Maps integration
│   │   │   ├── AIChatBox.tsx       # AI chat interface
│   │   │   └── ui/                 # shadcn/ui components
│   │   ├── hooks/                  # Custom React hooks
│   │   │   └── useAuth.ts          # Authentication hook
│   │   ├── contexts/               # React contexts
│   │   │   └── ThemeContext.tsx    # Theme management
│   │   ├── lib/
│   │   │   ├── trpc.ts             # tRPC client setup
│   │   │   └── utils.ts            # Utility functions
│   │   ├── App.tsx                 # Main app component with routing
│   │   ├── main.tsx                # React entry point
│   │   └── index.css               # Global styles and design tokens
│   ├── index.html                  # HTML template
│   └── public/                     # Static assets (favicon, robots.txt)
│
├── server/                          # Backend (Express 4 + tRPC 11)
│   ├── _core/                      # Core server infrastructure
│   │   ├── index.ts                # Server entry point
│   │   ├── context.ts              # tRPC context builder
│   │   ├── oauth.ts                # OAuth authentication flow
│   │   ├── cookies.ts              # Session cookie management
│   │   ├── vite.ts                 # Vite dev server setup
│   │   ├── trpc.ts                 # tRPC router initialization
│   │   ├── env.ts                  # Environment variables
│   │   ├── llm.ts                  # LLM integration (Claude)
│   │   ├── imageGeneration.ts      # AI image generation
│   │   ├── voiceTranscription.ts   # Speech-to-text
│   │   ├── notification.ts         # Owner notifications
│   │   ├── map.ts                  # Google Maps API
│   │   ├── dataApi.ts              # Data API integration
│   │   ├── storageProxy.ts         # S3 storage proxy
│   │   ├── heartbeat.ts            # Scheduled tasks
│   │   ├── systemRouter.ts         # System tRPC routes
│   │   └── sdk.ts                  # OAuth SDK
│   ├── routers.ts                  # tRPC procedure definitions
│   ├── db.ts                       # Database query helpers
│   ├── storage.ts                  # S3 storage helpers
│   └── auth.logout.test.ts         # Example test file
│
├── drizzle/                         # Database (MySQL + Drizzle ORM)
│   ├── schema.ts                   # Database schema definitions
│   ├── relations.ts                # Table relationships
│   ├── migrations/                 # Database migrations
│   └── meta/                       # Migration metadata
│
├── shared/                          # Shared code (frontend + backend)
│   ├── types.ts                    # Shared TypeScript types
│   ├── const.ts                    # Shared constants
│   └── _core/
│       └── errors.ts               # Error definitions
│
├── storage/                         # S3 storage configuration
├── references/                      # Documentation and references
│   └── periodic-updates.md         # Scheduled tasks documentation
│
├── vite.config.ts                  # Vite build configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies and scripts
├── drizzle.config.ts               # Drizzle ORM configuration
├── vitest.config.ts                # Test runner configuration
└── README.md                       # This file
```

## 🛠 Technology Stack

### Frontend
- **React 19** - UI framework
- **Tailwind CSS 4** - Utility-first CSS
- **shadcn/ui** - Component library
- **Wouter** - Lightweight routing
- **React Query** - Data fetching and caching
- **Vite** - Build tool and dev server

### Backend
- **Express 4** - Web server
- **tRPC 11** - Type-safe API
- **Drizzle ORM** - Database toolkit
- **MySQL** - Database
- **TypeScript** - Type safety

### Infrastructure & Services
- **OAuth** - User authentication
- **Google Maps API** - Location services
- **Claude AI** - LLM integration
- **S3 Storage** - File uploads
- **Whisper API** - Speech transcription

## 🚀 Getting Started

### Prerequisites
- Node.js 22+
- pnpm (package manager)
- MySQL database
- Environment variables configured

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dopamine-apparel-web
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env` file with required variables:
   ```
   DATABASE_URL=mysql://user:password@localhost:3306/dopamine
   JWT_SECRET=your_secret_key
   OAUTH_SERVER_URL=https://api.example.com
   VITE_OAUTH_PORTAL_URL=https://portal.example.com
   ```

4. **Set up database**
   ```bash
   pnpm db:push
   ```

5. **Start development server**
   ```bash
   pnpm dev
   ```

   The app will be available at `http://localhost:3000`

## 📝 Development Workflow

### Build Process

```bash
# Development mode (with hot reload)
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Run tests
pnpm test

# Format code
pnpm format

# Type check
pnpm check
```

### Database Migrations

```bash
# Generate migrations from schema changes
pnpm db:push

# View migration status
pnpm drizzle-kit status
```

### Adding New Features

1. **Update database schema** in `drizzle/schema.ts`
2. **Run migrations** with `pnpm db:push`
3. **Add query helpers** in `server/db.ts`
4. **Create tRPC procedures** in `server/routers.ts`
5. **Build UI components** in `client/src/pages/` or `client/src/components/`
6. **Call procedures** using `trpc.*` hooks in components
7. **Write tests** in `server/*.test.ts`
8. **Run tests** with `pnpm test`

## 🗄 Database Schema

### Users Table
Stores user account information with OAuth integration.

```sql
- id: Primary key
- openId: OAuth identifier (unique)
- name: User's full name
- email: Email address
- loginMethod: Authentication method
- role: User role (user/admin)
- createdAt, updatedAt, lastSignedIn: Timestamps
```

### Addresses Table
Stores shipping addresses for users.

```sql
- id: Primary key
- userId: Foreign key to users
- fullName, phoneNumber, streetAddress, city, state, postalCode, country
- isDefault: Default shipping address flag
- createdAt, updatedAt: Timestamps
```

### Orders Table
Tracks customer orders.

```sql
- id: Primary key
- userId: Foreign key to users
- totalPrice: Order total
- paymentMethod: Payment type (googlePay, applePay, card)
- status: Order status (pending, completed, shipped)
- createdAt, updatedAt: Timestamps
```

### OrderItems Table
Line items for each order.

```sql
- id: Primary key
- orderId: Foreign key to orders
- productId: Product identifier
- quantity: Item quantity
- price: Price at purchase time
```

### BankAccounts Table
Secure storage for payment method information.

```sql
- id: Primary key
- userId: Foreign key to users
- bankName: Bank name
- accountNumber: Account number (encrypted)
- accountHolder: Account holder name
- isActive: Account status
- createdAt, updatedAt: Timestamps
```

### TryOnSessions Table
Virtual try-on history.

```sql
- id: Primary key
- userId: Foreign key to users
- productId: Product being tried on
- imageUrl: Uploaded image URL
- resultUrl: Try-on result URL
- createdAt: Timestamp
```

## 🔐 Authentication Flow

1. User clicks "Login" button
2. Redirected to OAuth provider
3. User grants permission
4. OAuth callback handler exchanges code for token
5. User info fetched from OAuth server
6. Session cookie created
7. User redirected to original page
8. Protected routes check for valid session

## 🎨 Design System

### Color Palette
- **Primary Black**: #000000
- **Primary White**: #FFFFFF
- **Gold Accent**: #D4AF37
- **Text Gray**: #666666
- **Border Gray**: #CCCCCC

### Typography
- **Display Font**: Playfair Display (headings)
- **Body Font**: IBM Plex Sans (content)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spacing
- Base unit: 4px
- Common: 8px, 12px, 16px, 24px, 32px, 48px, 64px

### Animation
- Default easing: cubic-bezier(0.23, 1, 0.32, 1)
- Duration: 150-200ms for UI elements
- Respect `prefers-reduced-motion` media query

## 📊 API Routes

### Public Routes
- `GET /` - Home page (product catalog)
- `POST /api/oauth/callback` - OAuth callback handler

### Protected Routes (require login)
- `GET /account` - User profile and addresses
- `GET /checkout` - Checkout page
- `POST /api/trpc/checkout.createOrder` - Create order
- `GET /orders` - Order history
- `GET /virtual-try-on` - Virtual try-on feature
- `GET /admin` - Admin panel (admin only)

### tRPC Procedures

#### Auth
- `auth.me` - Get current user
- `auth.logout` - Logout user

#### Profile
- `profile.getProfile` - Get user profile
- `profile.updateProfile` - Update profile
- `profile.getAddresses` - Get user addresses
- `profile.createAddress` - Create new address
- `profile.updateAddress` - Update address
- `profile.deleteAddress` - Delete address

#### Orders
- `orders.getOrders` - Get user orders
- `orders.getOrderDetails` - Get order details
- `orders.createOrder` - Create new order

#### Bank Accounts (Admin)
- `bankAccount.getAccounts` - Get all accounts
- `bankAccount.createAccount` - Create account
- `bankAccount.updateAccount` - Update account
- `bankAccount.deleteAccount` - Delete account

#### Virtual Try-On
- `tryOn.uploadImage` - Upload image for try-on
- `tryOn.getSessions` - Get try-on history

## 🧪 Testing

The project uses **Vitest** for unit testing.

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Run specific test file
pnpm test server/auth.logout.test.ts
```

### Example Test
```typescript
import { describe, it, expect } from 'vitest';
import { logout } from '../auth';

describe('Auth', () => {
  it('should clear session on logout', async () => {
    const result = await logout();
    expect(result).toBe(true);
  });
});
```

## 🚀 Deployment

### Build for Production
```bash
pnpm build
```

This creates:
- `dist/public/` - Compiled frontend assets
- `dist/index.js` - Production server bundle

### Environment Variables (Production)
Set these in your deployment platform:
- `DATABASE_URL` - MySQL connection string
- `JWT_SECRET` - Session signing key
- `OAUTH_SERVER_URL` - OAuth provider URL
- `VITE_OAUTH_PORTAL_URL` - OAuth portal URL
- `NODE_ENV=production`

### Running in Production
```bash
NODE_ENV=production node dist/index.js
```

## 📚 Key Files Explained

### `client/src/main.tsx`
Entry point for the React application. Sets up tRPC client, React Query, and providers.

### `server/_core/index.ts`
Express server initialization. Configures middleware, OAuth routes, tRPC API, and static file serving.

### `drizzle/schema.ts`
Database schema definitions using Drizzle ORM. All tables and types are defined here.

### `server/routers.ts`
All tRPC procedure definitions. This is where business logic is implemented.

### `client/src/App.tsx`
Main routing configuration. Defines all routes and their corresponding components.

### `vite.config.ts`
Vite build configuration. Handles both frontend bundling and backend server setup.

## 🔧 Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Solution**: Ensure MySQL is running and `DATABASE_URL` is correct.

### OAuth Callback Fails
```
Error: Invalid redirect URI
```
**Solution**: Update OAuth provider settings with correct callback URL.

### Build Size Warning
```
Some chunks are larger than 500 kB
```
**Solution**: This is a warning. Consider code-splitting if needed.

### Hot Reload Not Working
**Solution**: Restart dev server with `pnpm dev`

## 📖 Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [tRPC Documentation](https://trpc.io)
- [Drizzle ORM](https://orm.drizzle.team)
- [Express.js](https://expressjs.com)
- [Vite Guide](https://vitejs.dev)

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 👨‍💻 Development Notes

### Code Style
- Use TypeScript for type safety
- Follow ESLint configuration
- Format with Prettier before committing
- Write tests for new features

### Best Practices
- Keep components small and focused
- Use React hooks for state management
- Leverage tRPC for type-safe APIs
- Write descriptive commit messages
- Update documentation when adding features

### Performance Tips
- Use React.memo for expensive components
- Implement code splitting for large routes
- Optimize images before uploading
- Use database indexes for frequent queries
- Cache API responses with React Query

---

**Built with ❤️ for fashion enthusiasts**

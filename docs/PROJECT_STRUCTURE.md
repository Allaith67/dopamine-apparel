# Project Structure - Detailed Guide

## Directory Organization

```
dopamine-apparel-web/
│
├── 📁 client/                    # React Frontend Application
│   ├── 📁 src/
│   │   ├── 📁 pages/            # Page-level components (routes)
│   │   │   ├── Home.tsx         # Landing page & product catalog
│   │   │   ├── Account.tsx      # User profile & addresses
│   │   │   ├── Checkout.tsx     # Payment checkout flow
│   │   │   ├── Orders.tsx       # Order history & details
│   │   │   ├── VirtualTryOn.tsx # AI-powered try-on feature
│   │   │   ├── AdminPanel.tsx   # Admin dashboard (bank accounts)
│   │   │   └── NotFound.tsx     # 404 error page
│   │   │
│   │   ├── 📁 components/       # Reusable UI components
│   │   │   ├── Header.tsx       # Navigation & logo
│   │   │   ├── Footer.tsx       # Footer section
│   │   │   ├── HeroSection.tsx  # Hero banner with CTA
│   │   │   ├── ProductCard.tsx  # Single product card
│   │   │   ├── ProductsGrid.tsx # Grid of products
│   │   │   ├── AuthDialog.tsx   # Login modal dialog
│   │   │   ├── DashboardLayout.tsx  # Dashboard wrapper
│   │   │   ├── Map.tsx          # Google Maps integration
│   │   │   ├── AIChatBox.tsx    # AI chat interface
│   │   │   └── 📁 ui/           # shadcn/ui components
│   │   │       ├── button.tsx
│   │   │       ├── card.tsx
│   │   │       ├── dialog.tsx
│   │   │       ├── input.tsx
│   │   │       ├── form.tsx
│   │   │       └── ... (40+ UI components)
│   │   │
│   │   ├── 📁 hooks/            # Custom React hooks
│   │   │   └── useAuth.ts       # Authentication state hook
│   │   │
│   │   ├── 📁 contexts/         # React contexts
│   │   │   └── ThemeContext.tsx # Dark/light theme management
│   │   │
│   │   ├── 📁 lib/              # Utility libraries
│   │   │   ├── trpc.ts          # tRPC client configuration
│   │   │   └── utils.ts         # Helper functions
│   │   │
│   │   ├── 📁 _core/            # Core hooks
│   │   │   └── hooks/
│   │   │       └── useAuth.ts   # Auth hook (duplicate location)
│   │   │
│   │   ├── App.tsx              # Main app with routing
│   │   ├── main.tsx             # React entry point & providers
│   │   ├── index.css            # Global styles & design tokens
│   │   └── const.ts             # Frontend constants
│   │
│   ├── index.html               # HTML template
│   ├── public/                  # Static assets
│   │   ├── favicon.ico
│   │   ├── robots.txt
│   │   └── __manus__/           # Debug utilities
│   │
│   └── tsconfig.json            # TypeScript config for client
│
├── 📁 server/                   # Express Backend Application
│   ├── 📁 _core/                # Core server infrastructure
│   │   ├── index.ts             # Server entry point & middleware
│   │   ├── context.ts           # tRPC context builder
│   │   ├── oauth.ts             # OAuth authentication routes
│   │   ├── cookies.ts           # Session cookie management
│   │   ├── vite.ts              # Vite dev server setup
│   │   ├── trpc.ts              # tRPC router initialization
│   │   ├── env.ts               # Environment variables loader
│   │   ├── llm.ts               # Claude AI integration
│   │   ├── imageGeneration.ts   # AI image generation
│   │   ├── voiceTranscription.ts # Whisper speech-to-text
│   │   ├── notification.ts      # Owner notifications
│   │   ├── map.ts               # Google Maps API wrapper
│   │   ├── dataApi.ts           # Data API integration
│   │   ├── storageProxy.ts      # S3 storage proxy
│   │   ├── heartbeat.ts         # Scheduled tasks
│   │   ├── systemRouter.ts      # System tRPC routes
│   │   ├── sdk.ts               # OAuth SDK
│   │   └── 📁 types/
│   │       └── manusTypes.ts    # OAuth type definitions
│   │
│   ├── routers.ts               # All tRPC procedure definitions
│   ├── db.ts                    # Database query helpers
│   ├── storage.ts               # S3 storage helpers
│   ├── index.ts                 # Server export
│   ├── auth.logout.test.ts      # Example test file
│   └── tsconfig.json            # TypeScript config for server
│
├── 📁 drizzle/                  # Database Schema & ORM
│   ├── schema.ts                # Table definitions
│   │   ├── users table
│   │   ├── addresses table
│   │   ├── orders table
│   │   ├── orderItems table
│   │   ├── bankAccounts table
│   │   └── tryOnSessions table
│   │
│   ├── relations.ts             # Table relationships
│   ├── 📁 migrations/           # SQL migrations
│   │   └── .gitkeep
│   │
│   ├── 📁 meta/                 # Migration metadata
│   │   └── _journal.json
│   │
│   └── drizzle.config.ts        # Drizzle ORM config
│
├── 📁 shared/                   # Shared Code (Frontend + Backend)
│   ├── types.ts                 # Shared TypeScript types
│   ├── const.ts                 # Shared constants
│   └── 📁 _core/
│       └── errors.ts            # Error definitions
│
├── 📁 storage/                  # S3 Storage Configuration
│   └── (storage helpers)
│
├── 📁 references/               # Documentation & References
│   └── periodic-updates.md      # Scheduled tasks guide
│
├── 📁 .manus-logs/              # Development logs
│   ├── devserver.log            # Dev server logs
│   ├── browserConsole.log       # Browser console logs
│   ├── networkRequests.log      # HTTP request logs
│   └── sessionReplay.log        # User interaction logs
│
├── 📁 .git/                     # Git repository
├── 📁 node_modules/             # Dependencies (not in git)
├── 📁 dist/                     # Production build (not in git)
│
├── 📄 package.json              # Dependencies & scripts
├── 📄 pnpm-lock.yaml            # Dependency lock file
├── 📄 tsconfig.json             # Root TypeScript config
├── 📄 vite.config.ts            # Vite build configuration
├── 📄 vitest.config.ts          # Test runner configuration
├── 📄 .gitignore                # Git ignore rules
├── 📄 .prettierrc                # Code formatter config
├── 📄 .prettierignore            # Prettier ignore rules
├── 📄 components.json            # shadcn/ui config
├── 📄 template.json              # Project template metadata
│
├── 📄 README.md                 # Main project documentation
├── 📄 GITHUB_SETUP.md           # GitHub push instructions
├── 📄 PROJECT_STRUCTURE.md      # This file
└── 📄 BUILD_INFO.txt            # Build information
```

## File Purposes

### Frontend (client/)

| File | Purpose |
|------|---------|
| `pages/Home.tsx` | Product listing, filtering, hero section |
| `pages/Account.tsx` | User profile, address management |
| `pages/Checkout.tsx` | Shopping cart, payment methods, order creation |
| `pages/Orders.tsx` | Order history, order details |
| `pages/VirtualTryOn.tsx` | Image upload, AI try-on preview |
| `pages/AdminPanel.tsx` | Bank account management (admin only) |
| `components/Header.tsx` | Navigation, logo, login button |
| `components/ProductCard.tsx` | Individual product display |
| `lib/trpc.ts` | tRPC client setup with React Query |
| `App.tsx` | Route definitions and layout |
| `main.tsx` | React providers and entry point |
| `index.css` | Global styles, design tokens, animations |

### Backend (server/)

| File | Purpose |
|------|---------|
| `_core/index.ts` | Express server, middleware, static serving |
| `_core/oauth.ts` | OAuth callback, token exchange |
| `_core/context.ts` | tRPC context with user data |
| `routers.ts` | All tRPC procedures (queries/mutations) |
| `db.ts` | Database query helpers |
| `storage.ts` | S3 upload/download helpers |

### Database (drizzle/)

| File | Purpose |
|------|---------|
| `schema.ts` | Table definitions with types |
| `relations.ts` | Foreign key relationships |
| `migrations/` | SQL migration files |

## Key Concepts

### Frontend Architecture

**Pages** → Components → UI Components
- Pages are route-level components
- Components are reusable UI pieces
- UI components are from shadcn/ui

**State Management**
- useAuth() hook for authentication
- React Query for server state
- Context for theme/global state

**Styling**
- Tailwind CSS for utilities
- CSS variables for design tokens
- Global styles in index.css

### Backend Architecture

**tRPC Procedures** → Database Queries → Response
- Procedures are type-safe API endpoints
- Queries fetch data (GET-like)
- Mutations modify data (POST/PUT/DELETE-like)

**Database Flow**
- Schema defines tables
- Queries in db.ts fetch data
- Procedures call queries
- Frontend calls procedures via tRPC

**Authentication**
- OAuth login redirects to provider
- Callback exchanges code for token
- User data stored in session
- Protected procedures check session

## Development Workflow

### Adding a New Feature

1. **Database** (if needed)
   - Add table to `drizzle/schema.ts`
   - Run `pnpm db:push`

2. **Backend**
   - Add query helper in `server/db.ts`
   - Add procedure in `server/routers.ts`
   - Write test in `server/*.test.ts`

3. **Frontend**
   - Create component in `client/src/components/`
   - Or create page in `client/src/pages/`
   - Add route in `client/src/App.tsx`
   - Call procedure with `trpc.*.useQuery/useMutation`

4. **Test**
   - Run `pnpm test`
   - Test in browser
   - Check console for errors

### Building & Deploying

```bash
# Development
pnpm dev          # Hot reload on changes

# Production
pnpm build        # Compile frontend + backend
pnpm start        # Run production server

# Testing
pnpm test         # Run unit tests
pnpm check        # Type check
pnpm format       # Format code
```

## Important Patterns

### Protected Routes
- Routes check `useAuth()` hook
- Redirect to login if not authenticated
- Protected procedures check `ctx.user`

### Form Handling
- Use React Hook Form with shadcn/ui
- Validation with Zod schemas
- Error handling in UI

### Data Fetching
- Use `trpc.*.useQuery()` for reads
- Use `trpc.*.useMutation()` for writes
- React Query handles caching

### Styling
- Use Tailwind classes
- Reference design tokens from CSS variables
- Keep responsive with breakpoints

## Common Tasks

### Adding a New Page
1. Create file in `client/src/pages/NewPage.tsx`
2. Add route in `client/src/App.tsx`
3. Add navigation link in `Header.tsx`

### Adding a New API Endpoint
1. Add procedure in `server/routers.ts`
2. Call with `trpc.newProcedure.useQuery/useMutation()`

### Adding a Database Table
1. Add to `drizzle/schema.ts`
2. Run `pnpm db:push`
3. Add queries in `server/db.ts`

### Styling a Component
1. Use Tailwind classes
2. Reference design tokens (colors, spacing)
3. Use responsive prefixes (sm:, md:, lg:)

## Performance Tips

- Code split large pages with React.lazy()
- Memoize expensive components
- Use React Query for caching
- Optimize images before upload
- Use database indexes for queries
- Minimize bundle size

## Debugging

- Check browser console for errors
- Check server logs in terminal
- Use React DevTools extension
- Use Network tab for API calls
- Use Database UI for data inspection

---

**For more details, see README.md**

# Dopamine Apparel - E-Commerce Platform

A professional, full-stack e-commerce platform built with **React 19**, **Express 4**, **tRPC 11**, and **MySQL**. Features a minimalist brutalism design with black and white aesthetic and gold accents.

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Set up database
pnpm db:push

# Start development server
pnpm dev

# Production build
pnpm build
NODE_ENV=production node dist/index.js
```

## 📁 Project Structure

```
dopamine-apparel-web/
├── frontend/          # React frontend (client-side)
├── backend/           # Express backend (server-side)
├── database/          # MySQL schema & migrations
├── docs/              # Documentation
└── shared/            # Shared types & constants
```

## 📚 Documentation

- **[README.md](./docs/README.md)** - Complete project guide
- **[PROJECT_STRUCTURE.md](./docs/PROJECT_STRUCTURE.md)** - Detailed directory organization
- **[GITHUB_SETUP.md](./docs/GITHUB_SETUP.md)** - GitHub push instructions

## 🎯 Key Features

- ✅ User authentication with OAuth
- ✅ Product catalog with filtering
- ✅ Shopping cart & checkout
- ✅ Order management
- ✅ Virtual try-on (AI-powered)
- ✅ Admin panel
- ✅ Responsive design
- ✅ Type-safe API (tRPC)

## 🛠 Tech Stack

**Frontend:** React 19 • Tailwind CSS 4 • shadcn/ui • Vite

**Backend:** Express 4 • tRPC 11 • Drizzle ORM • MySQL

**Infrastructure:** OAuth • Google Maps • Claude AI • S3 Storage

## 📖 Development

### Available Scripts

```bash
pnpm dev              # Start dev server with hot reload
pnpm build            # Build for production
pnpm start            # Run production server
pnpm test             # Run tests
pnpm format           # Format code
pnpm check            # Type check
pnpm db:push          # Apply database migrations
```

### Adding Features

1. Update database schema in `database/schema.ts`
2. Add query helpers in `backend/db.ts`
3. Create tRPC procedures in `backend/routers.ts`
4. Build UI components in `frontend/components/`
5. Call procedures with `trpc.*` hooks

## 🔐 Environment Variables

```
DATABASE_URL=mysql://user:password@localhost:3306/dopamine
JWT_SECRET=your_secret_key
OAUTH_SERVER_URL=https://api.example.com
VITE_OAUTH_PORTAL_URL=https://portal.example.com
```

## 📊 Database Schema

- **users** - User accounts
- **addresses** - Shipping addresses
- **orders** - Customer orders
- **orderItems** - Order line items
- **bankAccounts** - Payment methods
- **tryOnSessions** - Virtual try-on history

## 🚀 Deployment

```bash
# Build
pnpm build

# Set environment variables on your platform
# Then run:
NODE_ENV=production node dist/index.js
```

## 📝 License

MIT License

---

**For detailed documentation, see [docs/README.md](./docs/README.md)**

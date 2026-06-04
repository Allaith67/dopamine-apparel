# Backend - Express + tRPC Server

Express 4 server with tRPC 11 for type-safe API endpoints.

## Structure

```
backend/
├── _core/               # Core infrastructure
│   ├── index.ts         # Server entry point
│   ├── oauth.ts         # OAuth authentication
│   ├── context.ts       # tRPC context
│   ├── vite.ts          # Vite dev server
│   ├── trpc.ts          # tRPC setup
│   ├── env.ts           # Environment variables
│   ├── llm.ts           # Claude AI
│   ├── imageGeneration.ts
│   ├── voiceTranscription.ts
│   ├── notification.ts  # Owner notifications
│   ├── map.ts           # Google Maps
│   ├── storage.ts       # S3 proxy
│   ├── heartbeat.ts     # Scheduled tasks
│   └── sdk.ts           # OAuth SDK
├── routers.ts           # tRPC procedures
├── db.ts                # Database queries
├── storage.ts           # S3 helpers
└── auth.logout.test.ts  # Example test
```

## Key Files

- `_core/index.ts` - Express server & middleware
- `routers.ts` - All API procedures
- `db.ts` - Database query helpers
- `storage.ts` - S3 upload/download

## tRPC Procedures

### Auth
- `auth.me` - Get current user
- `auth.logout` - Logout

### Profile
- `profile.getProfile` - Get user data
- `profile.updateProfile` - Update profile
- `profile.getAddresses` - Get addresses
- `profile.createAddress` - Add address
- `profile.updateAddress` - Update address
- `profile.deleteAddress` - Delete address

### Orders
- `orders.getOrders` - Get user orders
- `orders.getOrderDetails` - Get order details
- `orders.createOrder` - Create order

### Bank Accounts (Admin)
- `bankAccount.getAccounts` - Get all accounts
- `bankAccount.createAccount` - Create account
- `bankAccount.updateAccount` - Update account
- `bankAccount.deleteAccount` - Delete account

### Virtual Try-On
- `tryOn.uploadImage` - Upload image
- `tryOn.getSessions` - Get history

## Development

```bash
pnpm dev      # Start dev server
pnpm test     # Run tests
pnpm build    # Build for production
```

## Adding Procedures

1. Add query helper in `db.ts`
2. Create procedure in `routers.ts`
3. Write test in `*.test.ts`
4. Call from frontend with `trpc.*`

## Environment Variables

- `DATABASE_URL` - MySQL connection
- `JWT_SECRET` - Session key
- `OAUTH_SERVER_URL` - OAuth provider
- `VITE_OAUTH_PORTAL_URL` - OAuth portal

## Testing

```bash
pnpm test                    # Run all tests
pnpm test auth.logout.test   # Run specific test
```

## Deployment

```bash
pnpm build
NODE_ENV=production node dist/index.js
```

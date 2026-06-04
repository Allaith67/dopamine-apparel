# Frontend - React Application

React 19 frontend with Tailwind CSS 4 and shadcn/ui components.

## Structure

```
frontend/
├── src/
│   ├── pages/           # Route components
│   ├── components/      # Reusable UI components
│   ├── hooks/           # Custom React hooks
│   ├── contexts/        # React contexts
│   ├── lib/             # Utilities (tRPC client, etc)
│   ├── App.tsx          # Main app with routing
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
└── tsconfig.json        # TypeScript config
```

## Key Files

- `src/App.tsx` - Route definitions
- `src/lib/trpc.ts` - tRPC client setup
- `src/index.css` - Design tokens & global styles
- `src/_core/hooks/useAuth.ts` - Authentication hook

## Development

```bash
pnpm dev      # Start dev server
pnpm build    # Build for production
```

## Pages

- `/` - Home (product catalog)
- `/account` - User profile
- `/checkout` - Shopping cart & payment
- `/orders` - Order history
- `/virtual-try-on` - AI try-on feature
- `/admin` - Admin panel (admin only)

## Components

- `Header.tsx` - Navigation
- `Footer.tsx` - Footer
- `ProductCard.tsx` - Product display
- `ProductsGrid.tsx` - Product listing
- `AuthDialog.tsx` - Login modal
- `DashboardLayout.tsx` - Dashboard wrapper

## Styling

- Tailwind CSS for utilities
- CSS variables for design tokens
- Responsive design with breakpoints
- Dark/light theme support

## API Integration

All API calls use tRPC:

```tsx
const { data } = trpc.products.list.useQuery();
const mutation = trpc.orders.create.useMutation();
```

See `src/lib/trpc.ts` for client configuration.

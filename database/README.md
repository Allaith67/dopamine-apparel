# Database - MySQL Schema

Drizzle ORM with MySQL for type-safe database operations.

## Structure

```
database/
├── schema.ts            # Table definitions
├── relations.ts         # Foreign key relationships
├── migrations/          # SQL migration files
└── meta/                # Migration metadata
```

## Tables

### users
User accounts with OAuth integration.

```
- id: Primary key
- openId: OAuth identifier (unique)
- name: User's full name
- email: Email address
- loginMethod: Authentication method
- role: user | admin
- createdAt, updatedAt, lastSignedIn
```

### addresses
Shipping addresses for users.

```
- id: Primary key
- userId: Foreign key → users
- fullName, phoneNumber, streetAddress
- city, state, postalCode, country
- isDefault: Default address flag
- createdAt, updatedAt
```

### orders
Customer orders.

```
- id: Primary key
- userId: Foreign key → users
- totalPrice: Order total
- paymentMethod: googlePay | applePay | card
- status: pending | completed | shipped
- createdAt, updatedAt
```

### orderItems
Line items for orders.

```
- id: Primary key
- orderId: Foreign key → orders
- productId: Product identifier
- quantity: Item quantity
- price: Price at purchase
```

### bankAccounts
Payment method information.

```
- id: Primary key
- userId: Foreign key → users
- bankName: Bank name
- accountNumber: Account number (encrypted)
- accountHolder: Account holder name
- isActive: Account status
- createdAt, updatedAt
```

### tryOnSessions
Virtual try-on history.

```
- id: Primary key
- userId: Foreign key → users
- productId: Product being tried
- imageUrl: Uploaded image URL
- resultUrl: Try-on result URL
- createdAt
```

## Migrations

```bash
# Generate migrations from schema changes
pnpm db:push

# Check migration status
pnpm drizzle-kit status

# View migrations
ls database/migrations/
```

## Adding Tables

1. Add table definition to `schema.ts`
2. Run `pnpm db:push`
3. Add query helpers in `backend/db.ts`
4. Create procedures in `backend/routers.ts`

## Query Helpers

Database query helpers are in `backend/db.ts`:

```typescript
// Example
export async function getUserById(id: number) {
  return db.query.users.findFirst({
    where: eq(users.id, id)
  });
}
```

## Development

```bash
pnpm db:push      # Apply migrations
pnpm db:studio    # Open database UI
```

## Relationships

- users ← addresses (1:many)
- users ← orders (1:many)
- users ← bankAccounts (1:many)
- users ← tryOnSessions (1:many)
- orders ← orderItems (1:many)

## Tips

- Always use migrations for schema changes
- Keep queries in `backend/db.ts`
- Use Drizzle types for type safety
- Test queries before production

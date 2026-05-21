import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, addresses, orders, orderItems, bankAccounts, tryOnSessions, Address, InsertAddress, Order, InsertOrder, OrderItem, InsertOrderItem, BankAccount, InsertBankAccount, TryOnSession, InsertTryOnSession } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Address functions
export async function getUserAddresses(userId: number): Promise<Address[]> {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(addresses).where(eq(addresses.userId, userId));
}

export async function createAddress(address: InsertAddress): Promise<Address | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(addresses).values(address);
  const insertedId = (result as any).insertId;
  
  if (insertedId) {
    const created = await db.select().from(addresses).where(eq(addresses.id, insertedId)).limit(1);
    return created.length > 0 ? created[0] : null;
  }
  return null;
}

export async function updateAddress(id: number, address: Partial<InsertAddress>): Promise<Address | null> {
  const db = await getDb();
  if (!db) return null;

  await db.update(addresses).set(address).where(eq(addresses.id, id));
  
  const updated = await db.select().from(addresses).where(eq(addresses.id, id)).limit(1);
  return updated.length > 0 ? updated[0] : null;
}

export async function deleteAddress(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  await db.delete(addresses).where(eq(addresses.id, id));
  return true;
}

// Order functions
export async function getUserOrders(userId: number): Promise<Order[]> {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(orders).where(eq(orders.userId, userId));
}

export async function createOrder(order: InsertOrder): Promise<Order | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(orders).values(order);
  const insertedId = (result as any).insertId;
  
  if (insertedId) {
    const created = await db.select().from(orders).where(eq(orders.id, insertedId)).limit(1);
    return created.length > 0 ? created[0] : null;
  }
  return null;
}

export async function updateOrder(id: number, order: Partial<InsertOrder>): Promise<Order | null> {
  const db = await getDb();
  if (!db) return null;

  await db.update(orders).set(order).where(eq(orders.id, id));
  
  const updated = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  return updated.length > 0 ? updated[0] : null;
}

// Order items functions
export async function addOrderItem(item: InsertOrderItem): Promise<OrderItem | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(orderItems).values(item);
  const insertedId = (result as any).insertId;
  
  if (insertedId) {
    const created = await db.select().from(orderItems).where(eq(orderItems.id, insertedId)).limit(1);
    return created.length > 0 ? created[0] : null;
  }
  return null;
}

export async function getOrderItems(orderId: number): Promise<OrderItem[]> {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
}

// Bank account functions
export async function getUserBankAccount(userId: number): Promise<BankAccount | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(bankAccounts).where(and(eq(bankAccounts.userId, userId), eq(bankAccounts.isActive, true))).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createBankAccount(account: InsertBankAccount): Promise<BankAccount | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(bankAccounts).values(account);
  const insertedId = (result as any).insertId;
  
  if (insertedId) {
    const created = await db.select().from(bankAccounts).where(eq(bankAccounts.id, insertedId)).limit(1);
    return created.length > 0 ? created[0] : null;
  }
  return null;
}

export async function updateBankAccount(id: number, account: Partial<InsertBankAccount>): Promise<BankAccount | null> {
  const db = await getDb();
  if (!db) return null;

  await db.update(bankAccounts).set(account).where(eq(bankAccounts.id, id));
  
  const updated = await db.select().from(bankAccounts).where(eq(bankAccounts.id, id)).limit(1);
  return updated.length > 0 ? updated[0] : null;
}

// Try-on session functions
export async function createTryOnSession(session: InsertTryOnSession): Promise<TryOnSession | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(tryOnSessions).values(session);
  const insertedId = (result as any).insertId;
  
  if (insertedId) {
    const created = await db.select().from(tryOnSessions).where(eq(tryOnSessions.id, insertedId)).limit(1);
    return created.length > 0 ? created[0] : null;
  }
  return null;
}

export async function getUserTryOnSessions(userId: number): Promise<TryOnSession[]> {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(tryOnSessions).where(eq(tryOnSessions.userId, userId));
}

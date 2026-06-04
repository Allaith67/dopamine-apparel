import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { getUserAddresses, createAddress, updateAddress, deleteAddress, getUserOrders, createOrder, addOrderItem, getOrderItems, getUserBankAccount, createBankAccount, updateBankAccount, createTryOnSession, getUserTryOnSessions } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // User profile and addresses
  profile: router({
    getAddresses: protectedProcedure.query(async ({ ctx }) => {
      return await getUserAddresses(ctx.user.id);
    }),

    createAddress: protectedProcedure
      .input(z.object({
        fullName: z.string().min(1),
        phoneNumber: z.string().min(1),
        streetAddress: z.string().min(1),
        city: z.string().min(1),
        state: z.string().min(1),
        postalCode: z.string().min(1),
        country: z.string().min(1),
        isDefault: z.boolean().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await createAddress({
          userId: ctx.user.id,
          ...input,
        });
      }),

    updateAddress: protectedProcedure
      .input(z.object({
        id: z.number(),
        fullName: z.string().optional(),
        phoneNumber: z.string().optional(),
        streetAddress: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        postalCode: z.string().optional(),
        country: z.string().optional(),
        isDefault: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await updateAddress(id, data);
      }),

    deleteAddress: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await deleteAddress(input.id);
      }),
  }),

  // Orders
  orders: router({
    getOrders: protectedProcedure.query(async ({ ctx }) => {
      return await getUserOrders(ctx.user.id);
    }),

    createOrder: protectedProcedure
      .input(z.object({
        orderNumber: z.string(),
        totalAmount: z.string(),
        shippingAddress: z.string(),
        paymentMethod: z.enum(["google_pay", "apple_pay", "card"]),
        items: z.array(z.object({
          productId: z.string(),
          productName: z.string(),
          quantity: z.number(),
          price: z.string(),
          selectedColor: z.string().optional(),
        })),
      }))
      .mutation(async ({ ctx, input }) => {
        const order = await createOrder({
          userId: ctx.user.id,
          orderNumber: input.orderNumber,
          totalAmount: input.totalAmount as any,
          shippingAddress: input.shippingAddress,
          paymentMethod: input.paymentMethod,
          status: "pending",
        });

        if (order) {
          for (const item of input.items) {
            await addOrderItem({
              orderId: order.id,
              productId: item.productId,
              productName: item.productName,
              quantity: item.quantity,
              price: item.price as any,
              selectedColor: item.selectedColor,
            });
          }
        }

        return order;
      }),

    getOrderItems: protectedProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ input }) => {
        return await getOrderItems(input.orderId);
      }),
  }),

  // Bank account (admin only)
  bankAccount: router({
    getAccounts: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") return [];
      const account = await getUserBankAccount(ctx.user.id);
      return account ? [account] : [];
    }),

    createAccount: protectedProcedure
      .input(z.object({
        bankName: z.string(),
        accountHolder: z.string(),
        accountNumber: z.string(),
        iban: z.string(),
        swiftCode: z.string(),
        currency: z.string(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        return await createBankAccount({
          userId: ctx.user.id,
          bankName: input.bankName,
          accountHolder: input.accountHolder,
          accountType: "Saving Account Retail Islamic",
          accountNumber: input.accountNumber,
          iban: input.iban,
          swiftCode: input.swiftCode,
          currency: input.currency,
        });
      }),

    updateAccount: protectedProcedure
      .input(z.object({
        id: z.number(),
        bankName: z.string().optional(),
        accountHolder: z.string().optional(),
        accountNumber: z.string().optional(),
        iban: z.string().optional(),
        swiftCode: z.string().optional(),
        currency: z.string().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        const { id, ...data } = input;
        return await updateBankAccount(id, data);
      }),

    deleteAccount: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        // In a real app, you'd delete from the database
        // For now, just return success
        return { success: true };
      }),
  }),

  // Virtual try-on
  tryOn: router({
    createSession: protectedProcedure
      .input(z.object({
        productId: z.string(),
        userImageUrl: z.string(),
        resultImageUrl: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await createTryOnSession({
          userId: ctx.user.id,
          productId: input.productId,
          userImageUrl: input.userImageUrl,
          resultImageUrl: input.resultImageUrl,
        });
      }),

    getSessions: protectedProcedure.query(async ({ ctx }) => {
      return await getUserTryOnSessions(ctx.user.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;

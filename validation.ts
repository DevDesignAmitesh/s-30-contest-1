import z from "zod";

export const symbolSchema = z.enum(["BTC-PERP"]);

export const createUserSchema = z.object({
  userId: z.string(),
  initialBalance: z.number(),
});

export const getUserBalanceSchema = z.object({
  userId: z.string(),
});

export const getUserPositionSchema = z.object({
  userId: z.string(),
});

export const getSymbolOrderbookSchema = z.object({
  symbol: symbolSchema,
});

export const createOrderSchema = z.object({
  userId: z.string(),
  symbol: symbolSchema,
  side: z.enum(["long", "short"]),
  type: z.enum(["limit", "market"]),
  price: z.number().optional(),
  quantity: z.number().optional(),
  leverage: z.number().default(1),
  postOnly: z.boolean().default(false),
  clientOrderId: z.string(),
});

export type CreateOrderProps = z.infer<typeof createOrderSchema>

import type { Request, Response } from "express";
import { createOrderSchema } from "../validation";
import { orderRequestHandler } from "../orderRequestHandler";

export function createOrder(req: Request, res: Response) {
  const { data, success, error } = createOrderSchema.safeParse(req.body);

  if (!success) {
    console.log("zod error ", error);
    res.status(403).json({ message: "invalid inputs" })
    return
  }

  const orderResponse = orderRequestHandler(data)

  return res.status(200).json(orderResponse);

}


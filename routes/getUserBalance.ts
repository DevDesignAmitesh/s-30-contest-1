import type { Request, Response } from "express";
import { getUserBalanceSchema } from "../validation";
import { balanceManager } from "../managers/balance.manager";

export function getUserBalance(req: Request, res: Response) {
  const { success, data, error } = getUserBalanceSchema.safeParse(req.params); 

  if (!success) {
    console.log("zod error ", error)
    res.status(403).json({ message: "invalid inputs" })
    return;
  }

  const { userId } = data;

  const balance = balanceManager.getBalance(userId);

  return res.json(balance);
}


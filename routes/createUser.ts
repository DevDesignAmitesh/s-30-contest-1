import type { Request, Response } from "express";
import { userManager } from "../managers/user.manager";
import { createUserSchema } from "../validation";
import { balanceManager } from "../managers/balance.manager";

export function createUser(req: Request, res: Response) {
  const { success, data, error } = createUserSchema.safeParse(req.body); 

  if (!success) {
    console.log("zod error ", error)
    res.status(403).json({ message: "invalid inputs" })
    return;
  }

  const { userId, initialBalance } = data;
  
  userManager.add({
    id: userId,
    initialBalance
  })
  balanceManager.initBalance(userId)

  return res.json({ userId })
}
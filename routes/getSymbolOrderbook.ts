import type { Request, Response } from "express";
import { engineManager } from "../managers/engine.manager";
import { getSymbolOrderbookSchema } from "../validation";

export function getSymbolOrderbook(req: Request, res: Response) {
  const { success, data, error } = getSymbolOrderbookSchema.safeParse(req.params); 

  if (!success) {
    console.log("zod error ", error)
    res.status(403).json({ message: "invalid inputs" })
    return;
  }

  const { symbol } = data;

  const orderbook = engineManager.getSymbolOrderbook(symbol);

  return res.json(orderbook);
}
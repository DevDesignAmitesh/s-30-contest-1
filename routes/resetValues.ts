import type { Request, Response } from "express";
import { userManager } from "../managers/user.manager";
import { balanceManager } from "../managers/balance.manager";
import { positionManager } from "../managers/position.manager";
import { engineManager } from "../managers/engine.manager";

export function resetValues(_req: Request, res: Response) {
  userManager.reset();
  balanceManager.reset();
  positionManager.reset();
  engineManager.reset();

  return res.json({ ok: true });
}


import type { Request, Response } from "express";
import { positionManager } from "../managers/position.manager";
import { getUserPositionSchema } from "../validation";

export function getUserPosition(req: Request, res: Response) {
  const { success, data, error } = getUserPositionSchema.safeParse(req.params); 

  if (!success) {
    console.log("zod error ", error)
    res.status(403).json({ message: "invalid inputs" })
    return;
  }

  const { userId } = data;

  const position = positionManager.getPosition(userId);
  
  return res.json({ positions: [position] }); 
}
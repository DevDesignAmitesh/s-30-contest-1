import type { Position } from "../types";

class PositionManager {
  // userId, positions
  private positions: Map<string, Position | null>
  private static instance: PositionManager

  constructor() {
    this.positions = new Map();
  }

  reset() {
    this.positions = new Map();
  }

  static getInstance(): PositionManager {
    if (!PositionManager.instance) PositionManager.instance = new PositionManager();
    return PositionManager.instance;
  }

  getPosition(userId: string) {
    const existingPosition = this.positions.get(userId);
    return existingPosition;
  }

  createPosition(userId: string, position: Position) {
    this.positions.set(userId, position)
  }

}


export const positionManager = PositionManager.getInstance();
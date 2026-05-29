import type { Balance } from "../types";
import { userManager } from "./user.manager";

class BalanceManager {
  // userId, balance
  private balances: Map<string, Balance>
  private static instance: BalanceManager

  constructor() {
    this.balances = new Map();
  }

  static getInstance(): BalanceManager {
    if (!BalanceManager.instance) BalanceManager.instance = new BalanceManager();
    return BalanceManager.instance;
  }

  reset() {
    this.balances = new Map();
  }
  
  initBalance(userId: string) {
    const user = userManager.get(userId);
    if (!user) return;

    this.balances.set(userId, {
      availableBalance: user.initialBalance,
      lockedMargin: 0,
      realizedPnl: 0,
      totalEquity: 0,
      userId
    })
  }

  getBalance(userId: string) {
    const user = userManager.get(userId);
    if (!user) return;

    const existingBalance = this.balances.get(userId);    
    
    if (!existingBalance) {
      this.balances.set(userId, {
        availableBalance: 0,
        lockedMargin: 0,
        realizedPnl: 0,
        totalEquity: 0,
        userId
      });
      
      const existingBalance = this.balances.get(userId)!;
      return existingBalance;
    }

    return existingBalance;
  }
  
  lock(userId: string, totalRequiredAmt: number) {
    const existingBalance = this.balances.get(userId);    
    if (!existingBalance) return null;

    this.balances.set(userId, {
      ...existingBalance,
      lockedMargin: existingBalance.lockedMargin - totalRequiredAmt,
    })

    return { lockedAmt: existingBalance.lockedMargin - totalRequiredAmt }
  }
}


export const balanceManager = BalanceManager.getInstance();
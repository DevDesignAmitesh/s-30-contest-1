import { balanceManager } from "./managers/balance.manager";
import { engineManager } from "./managers/engine.manager";
import { positionManager } from "./managers/position.manager";
import type { OrderResponse } from "./types";
import type { CreateOrderProps } from "./validation";

const LIQUIDATION_PERCENT = 0.2;

export function orderRequestHandler(data: CreateOrderProps): OrderResponse {
  const {
    clientOrderId,
    leverage,
    postOnly,
    side,
    symbol,
    type,
    userId,
    price,
    quantity,
  } = data;

  if (type === "limit") {
    if (price === undefined || quantity === undefined) {
      return {
        cancelledQuantity: 0,
        fills: [],
        margin: {
          locked: 0,
          released: 0,
          used: 0,
        },
        orderId: clientOrderId,
        reason: "price and qty should be defined in type limit",
        remainingQuantity: 0,
        status: "rejected",
      };
    }

    const actutalPriceWithLeverage = price * leverage;
    
    // locking user's amount
    const totalRequiredAmt = price * quantity;
    
    const haveSuffecientBalance = balanceManager.lock(userId, totalRequiredAmt);

    if (!haveSuffecientBalance) {
      return {
        cancelledQuantity: quantity,
        fills: [],
        margin: {
          locked: 0,
          released: 0,
          used: 0,
        },
        orderId: clientOrderId,
        reason: "insufficient margin",
        remainingQuantity: 0,
        status: "rejected",
      };
    }

    const { lockedAmt } = haveSuffecientBalance;

    const availableBestPrice = engineManager.findBestPrice(
      symbol,
      side === "long" ? "asks" : "bids",
      actutalPriceWithLeverage,
    );

    if (!availableBestPrice && postOnly) {
      return {
        cancelledQuantity: quantity,
        fills: [],
        margin: {
          locked: 0,
          released: 0,
          used: 0,
        },
        orderId: clientOrderId,
        reason: "Best price not found",
        remainingQuantity: quantity,
        status: "rejected",
      };
    }

    if (!availableBestPrice) {
      // add in the order book
      engineManager.addInOrderBook(
        symbol,
        side === "long" ? "bids" : "asks",
        actutalPriceWithLeverage,
        {
          createdAt: new Date(),
          orderId: clientOrderId,
          price: actutalPriceWithLeverage,
          quantity,
          userId,
        },
      );

      return {
        cancelledQuantity: 0,
        fills: [],
        margin: {
          locked: 0,
          released: 0,
          used: 0,
        },
        orderId: clientOrderId,
        reason: "Order added in the order book",
        remainingQuantity: quantity,
        status: "resting",
      };
    }

    // exectue the trade
 ``   if (quantity <= availableBestPrice.quantity) {
      engineManager.deductDataFromOrderBook(
        symbol,
        side === "long" ? "asks" : "bids",
        actutalPriceWithLeverage,
      );

      const averageEntryPrice = engineManager.getAveragePrice(userId);
      
      positionManager.createPosition(userId, {
        averageEntryPrice,
        liquidationPrice: price / LIQUIDATION_PERCENT,
        margin: price,
        quantity,
        side,
        symbol,
        unrealizedPnl: 0,
        userId
      })
    } else {
      // calculate the left qty and rerun the fn
    }
  }

  // type === "market" (obvi)
  else {
  }
}

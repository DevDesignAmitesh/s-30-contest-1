export type User = {
  id: string;
  initialBalance: number;
};

export type Balance = {
  userId: string;
  availableBalance: number;
  lockedMargin: number;
  totalEquity: number;
  realizedPnl: number;
};

export type Position = {
  userId: string;
  symbol: "BTC-PERP";
  side: "long" | "short";
  quantity: number;
  averageEntryPrice: number;
  margin: number;
  unrealizedPnl: number;
  liquidationPrice: number;
};

export type BIDS_ASKS = {
  orderId: string;
  userId: string;
  quantity: number;
  price: number;
  createdAt: Date;
};

export type OrderBook = {
  // price and other data
  asks: Record<number, BIDS_ASKS>;
  // price and other data
  bids: Record<number, BIDS_ASKS>;
  totalQuantity: number;
  lastTradedPrice: number;
};

export type OrderBookKey = "BTC-PERP";

export type OrderBooks = Record<OrderBookKey, OrderBook>;

export type OrderStatus =
  | "resting"
  | "filled"
  | "partially_filled"
  | "cancelled"
  | "rejected";

export type OrderResponse = {
  orderId: string;
  status: OrderStatus;
  reason: string;
  fills: Fill[];
  remainingQuantity: number;
  cancelledQuantity: number;
  margin: {
    locked: number;
    used: number;
    released: number;
  };
};

export type Fill = {
  userId: string;
  orderId: string;
  price: number;
  quantity: number;
  makerOrderId: string;
  makerUserId: string;
  takerUserId: string;
};

export type Order = {
  id: string
  userId: string;
  price: number;
  quantity: number;
  status: OrderStatus;
  symbol: OrderBookKey
  side: "long" | "short"
}

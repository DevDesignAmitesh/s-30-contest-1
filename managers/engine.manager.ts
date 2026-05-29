import type { BIDS_ASKS, Order, OrderBookKey, OrderBooks } from "../types";

class EngineManager {
  private orderbook: OrderBooks;
  private static instance: EngineManager;
  private orders: Map<string, Order[]>

  constructor() {
    this.orders = new Map();
    this.orderbook = {
      "BTC-PERP": {
        asks: {},
        bids: {
          200: {
            createdAt: new Date(),
            orderId: "1",
            price: 200,
            quantity: 10,
            userId: "1"
          }
        },
        lastTradedPrice: 0,
        totalQuantity: 0,
      },
    };
  }

  static getInstance(): EngineManager {
    if (!EngineManager.instance) EngineManager.instance = new EngineManager();
    return EngineManager.instance;
  }

  reset() {
    this.orderbook = {
      "BTC-PERP": {
        asks: {},
        bids: {},
        lastTradedPrice: 0,
        totalQuantity: 0,
      },
    };
  }
  
  getSymbolOrderbook(symbol: OrderBookKey) {
    const existingOrderBook = this.orderbook[symbol]

    const dataToSend = {
      symbol,
      bids: Object.values(existingOrderBook.bids),
      asks: Object.values(existingOrderBook.asks),
    }

    return dataToSend;
  }
  
  findBestPrice(symbol: OrderBookKey, side: "asks" | "bids", requestedPrice: number) {
    const orderBook = this.orderbook[symbol][side]
    let dataToSend = null;

    for (const [price_stringified, price_values] of Object.entries(orderBook)) {
      console.log(price_values)

      const price = Number(price_stringified);
  
      if (side === "asks") {
        if (price >= requestedPrice) {
          dataToSend =  price_values
          break;
        }
      } else {
        if (price <= requestedPrice) {
          dataToSend =  price_values
          break
        }
      }
    }

    return dataToSend; 
  }

  addInOrderBook (
    symbol: OrderBookKey, 
    side: "asks" | "bids", 
    requestedPrice: number,
    dataToAdd: BIDS_ASKS
  ) {
    this.orderbook[symbol][side][requestedPrice] = dataToAdd
    this.orderbook[symbol].totalQuantity += requestedPrice
    // TODO: sort by createdAt and price
  }
  
  deductDataFromOrderBook(
    symbol: OrderBookKey, 
    side: "asks" | "bids", 
    requestedPrice: number,
  ) {    
    this.orderbook[symbol].lastTradedPrice = requestedPrice;
    this.orderbook[symbol].totalQuantity -= requestedPrice;
    delete this.orderbook[symbol][side][requestedPrice];
  }

  getAveragePrice(userId: string) {
    const userOrders = this.orders.get(userId);
    let totalPrice = 0;
    let totalQty = 0

    userOrders?.forEach((ord) => {
      if (ord.userId !== userId) {
        // nothing
      } else {
        totalPrice += ord.price
        totalQty += ord.quantity
      }
    })

    return totalPrice / totalQty;
  }
}

export const engineManager = EngineManager.getInstance();

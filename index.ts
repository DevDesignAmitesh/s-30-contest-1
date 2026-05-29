import express from "express";
import cors from "cors";
import { resetValues } from "./routes/resetValues";
import { createUser } from "./routes/createUser";
import { createOrder } from "./routes/createOrder";
import { getUserBalance } from "./routes/getUserBalance";
import { getUserPosition } from "./routes/getUserPosition";
import { getSymbolOrderbook } from "./routes/getSymbolOrderbook";
import { runLiquidationOnMarkPrice } from "./routes/runLiquidationOnMarkPrice";

const app = express();

app.use(express.json())
app.use(cors())

app.post("/api/reset", resetValues)
app.post("/api/users", createUser)
app.post("/api/orders", createOrder)
app.get("/api/users/:userId/balance", getUserBalance)
app.get("/api/users/:userId/positions", getUserPosition)
app.get("/api/orderbook/:symbol", getSymbolOrderbook)
app.post("/api/mark-price", runLiquidationOnMarkPrice)

app.listen(3000, () => console.log("code is running at 3000"))

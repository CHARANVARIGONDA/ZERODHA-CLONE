require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const { HoldingsModel } = require("./models/HoldingsModel");
const { PositionsModel } = require("./models/PositionsModel");
const { OrdersModel } = require("./models/OrdersModel");
const { UserModel } = require("./models/UserModel");
const authRoutes = require("./routes/AuthRoutes");
const authMiddleware = require("./middleware/authentication.js");

const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3001"],
  credentials: true,
}));
app.use(bodyParser.json());
const cookieParser = require("cookie-parser");
app.use(cookieParser());
app.use("/auth", authRoutes);

app.get("/addHoldings", async (req, res) => {
  let tempHoldings = [
    {
      name: "BHARTIARTL",
      qty: 2,
      avg: 538.05,
      price: 541.15,
      net: "+0.58%",
      day: "+2.99%",
    },
    {
      name: "HDFCBANK",
      qty: 2,
      avg: 1383.4,
      price: 1522.35,
      net: "+10.04%",
      day: "+0.11%",
    },
    {
      name: "HINDUNILVR",
      qty: 1,
      avg: 2335.85,
      price: 2417.4,
      net: "+3.49%",
      day: "+0.21%",
    },
    {
      name: "INFY",
      qty: 1,
      avg: 1350.5,
      price: 1555.45,
      net: "+15.18%",
      day: "-1.60%",
      isLoss: true,
    },
    {
      name: "ITC",
      qty: 5,
      avg: 202.0,
      price: 207.9,
      net: "+2.92%",
      day: "+0.53%",
    },
  ];

  tempHoldings.forEach((item) => {
    let newHolding = new HoldingsModel(item);
    newHolding.save();
  });
  res.send("Holdings added successfully!");
});

app.get("/allHoldings", async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.get("/allOrders", async (req, res) => {
  let allOrders = await OrdersModel.find({});
  res.json(allOrders);
});

app.post("/newOrder", async (req, res) => {
  let newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode || req.body.model,
  });
  await newOrder.save();

  let newPosition = new PositionsModel({
    product: "CNC",
    name: req.body.name,
    qty: req.body.qty,
    avg: req.body.price,
    price: req.body.price,
    net: "+0.00%",
    day: "+0.00",
    isLoss: false,
  });
  await newPosition.save();
  res.send("Order placed successfully!");
});

const PORT = process.env.PORT || 3000;
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {

    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`✅ Server running on ${PORT}`);
    });

  })
  .catch((err) => {
    console.log(err);
  });
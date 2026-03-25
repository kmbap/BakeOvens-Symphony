import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();
const PORT = 3000;
dotenv.config();

app.use(express.json()); //middleware
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);
app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);
app.use("/api/order", orderRoutes);

app.listen(PORT, () => {
  //pseudocode
  //get -> fetch, name var name="Rysa"
  //post -> logic, if username="kmbap", password="pass123" alert login successful

  connectDB();
  console.log(`Server is running on PORT: ${PORT}`);
});

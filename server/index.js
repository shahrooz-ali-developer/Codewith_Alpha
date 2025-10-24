import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import ClientModel from "./models/client.js";
import dotenv from "dotenv";

dotenv.config(); // load .env

const app = express();
app.use(express.json());
app.use(cors());

//  MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log(" Connected to MongoDB Atlas"))
  .catch((err) => console.log(" MongoDB connection error:", err));

//  Routes
app.post("/contact", (req, res) => {
  ClientModel.create(req.body)
    .then((client) => res.json(client))
    .catch((err) => res.json(err));
});

//  Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

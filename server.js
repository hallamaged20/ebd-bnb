import "dotenv/config";
import dns from "node:dns";
import { connectDB } from "./db.js";
import listingRoutes from "./routes/listingRoutes.js";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express from "express";
const app = express();


app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to EBD!");
});

app.use("/api/listings", listingRoutes);

await connectDB();
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});


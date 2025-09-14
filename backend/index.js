import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import  sequelize from "./config/db.js";

// ✅ Import Routes
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import storeRoutes from "./routes/stores.js";   // <--- add this line
import ratingRoutes from './routes/ratings.js';
import "./models/index.js"; 
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/stores", storeRoutes);  // <--- add this line
app.use('/api/ratings', ratingRoutes);
// DB Sync
sequelize.sync().then(() => {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on port ${process.env.PORT || 5000}`);
  });
});

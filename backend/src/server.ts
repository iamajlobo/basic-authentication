import app from "./app";
import dotenv from "dotenv";
import authRoutes from "./features/auth/auth.route";
import { connectDB } from "./db";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.use("/api/v1/auth", authRoutes);

/**
 * Used to start the server
 */
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
};

startServer();

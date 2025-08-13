import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import { app } from "./app";

const PORT = Number(process.env.PORT ?? 4000);
const MONGO_URI = process.env.MONGO_URI!;
(async () => {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => console.log(`API http://localhost:${PORT}`));
})();

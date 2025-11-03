import express, { Express } from "express";
import { connectDB } from "./config/db";
import "dotenv/config";
import { UserRouter } from "./routes/userRoutes";

const app: Express = express();
const port = process.env.PORT;
connectDB();

app.use(express.json());

app.use("/api", UserRouter);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

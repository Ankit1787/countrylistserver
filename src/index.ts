import express, { Request, Response } from "express";
import config from "./config/config.js";
import { connectDatabase } from "./config/database.js";
import countryRouter from "./routes/country.routes.js";
import { authMiddleware } from "./middlewares/auth.js";
import userRouter from "./routes/user.routes.js";
import cors from "cors";

const app = express();
app.use(cors());

app.use(express.json());
app.use("/country", authMiddleware, countryRouter);
app.use("/user", userRouter);

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Country List Server is running" });
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

async function startServer(): Promise<void> {
  try {
    await connectDatabase();

    app.listen(config.port, () => {
      console.log(`Server is running at http://localhost:${config.port}`);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB", error);
    process.exit(1);
  }
}

void startServer();

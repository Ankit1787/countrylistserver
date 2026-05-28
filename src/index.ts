import express, { Request, Response } from "express";
import config from "./config/config";
import { connectDatabase } from "./config/database";
import countryRouter from "./routes/country.routes";
import { authMiddleware } from "./middlewares/auth";
import userRouter from "./routes/user.routes";

const app = express();

app.use(express.json());
app.use("/country",authMiddleware, countryRouter);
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

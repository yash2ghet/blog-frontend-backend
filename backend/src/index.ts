import express, { type Express } from "express";
import { env } from "./config/env.ts";
import { connectDB } from "./config/db.ts";
import { fromNodeHeaders, toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.ts";
import cors from "cors";

const app: Express = express();

const bootstrap = async () => {
  console.log(
    `Codebase check passed. Connected on port: ${env.PORT} in ${env.NODE_ENV} mode.`
  );
  await connectDB();

  app.use(
    cors({
      origin: "http://localhost:3000", // Replace with your frontend's origin
      methods: ["GET", "POST", "PUT", "DELETE"], // Specify allowed HTTP methods
      credentials: true, // Allow credentials (cookies, authorization headers, etc.)
    })
  );

  app.use(express.json());

  app.all("/api/auth/*splat", toNodeHandler(auth));
  app.get("/api/me", async (req, res) => {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });
    return res.json(session);
  });
};

app.listen(env.PORT, async () => await bootstrap());
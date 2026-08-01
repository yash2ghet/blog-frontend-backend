import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "./env.ts";

export async function connectDB() {
  try {
    // Disable prefetch as it is not supported for "Transaction" pool mode
    const client = postgres(env.DATABASE_URL, { prepare: false });
    const db = drizzle({ client });
    console.log("Conntected to database");
    return db;
  } catch (error) {
    console.error("❌ Invalid DB Connection:");
    process.exit(1);
  }
}

export const db = drizzle(env.DATABASE_URL!);
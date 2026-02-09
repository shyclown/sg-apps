import "dotenv/config";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schemas/schema";

const isLocalDev = process.env.DB_FILE_NAME && !process.env.TURSO_DATABASE_URL;

export const turso = createClient(
  isLocalDev
    ? { url: process.env.DB_FILE_NAME! }
    : {
        url: process.env.TURSO_DATABASE_URL!,
        authToken: process.env.TURSO_AUTH_TOKEN!,
      }
);

export const db = drizzle({ client: turso, schema });

import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { relations } from "./relation";
import { DATABASE_URL } from "@/config";

const pool = new Pool({
  connectionString: DATABASE_URL,
});
export const db = drizzle({ client: pool, relations });

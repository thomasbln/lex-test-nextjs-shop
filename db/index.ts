import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

// Self-hosted PostgreSQL (see docker-compose.yml). DATABASE_URL points at the
// shop's own Postgres instance, not a managed cloud service.
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const db = drizzle(pool, { schema });

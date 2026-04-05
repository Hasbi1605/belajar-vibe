import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

// Create the connection
const connection = await mysql.createConnection({
  uri: process.env.DATABASE_URL,
});

// Initialize drizzle
export const db = drizzle(connection, { schema, mode: "default" });

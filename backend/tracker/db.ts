import { SQLDatabase } from "encore.dev/storage/sqldb";

export const trackerDB = new SQLDatabase("tracker", {
  migrations: "./migrations",
});

import { SQLDatabase } from "encore.dev/storage/sqldb";

export const arcsDB = new SQLDatabase("arcs", {
  migrations: "./migrations",
});

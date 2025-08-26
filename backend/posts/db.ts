import { SQLDatabase } from "encore.dev/storage/sqldb";

export const postsDB = new SQLDatabase("posts", {
  migrations: "./migrations",
});

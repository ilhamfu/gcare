import { boolean, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const temporaryFileSchema = pgTable("temporary_files", {
  id: text().primaryKey(),
  file_name: text("file_name"),
  file_type: text("file_type"),
  drive: text("drive").default("fs").notNull(),
  created_at: timestamp({ withTimezone: true }).defaultNow(),
  consumed: boolean("consumed").default(false).notNull(),
});

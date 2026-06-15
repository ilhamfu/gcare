import { sql } from "drizzle-orm";
import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { userSchema } from "./auth";

export const initialStudySchema = pgTable("initial_studies", {
  id: uuid("id")
    .primaryKey()
    .default(sql`uuidv7()`),
  education_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
  encounter_code: text("encounter_code").notNull().unique(),
  acceptance_accept: boolean("acceptance_accept").notNull(),
  acceptance_rejection_reason: text("acceptance_rejection_reason"),
  recipient_recipient: text("recipient_recipient").notNull(),
  recipient_recipient_name: text("recipient_recipient_name"),
  recipient_other_recipient: text("recipient_other_recipient"),
  method_value: text("method_value").notNull(),
  method_other: text("method_other"),
  education_value: text("education_value").notNull(),
  education_other: text("education_other"),
  language_main: text("language_main").notNull(),
  language_other: text("language_other"),
  religion_value: text("religion_value").notNull(),
  religion_other: text("religion_other"),
  believe_value: text("believe_value").notNull(),
  challange_value: text("challange_value").array().default([]),
  challange_other: text("challange_other"),
  care_value: text("care_value").array().default([]),
  care_other: text("care_other"),
  literature: text("literature").default("b").notNull(),
  need_translator: boolean("need_translator").default(false).notNull(),
  need_interpreter: boolean("need_interpreter").default(false).notNull(),
  living_with: text("living_with").default("self").notNull(),
  educator_id: uuid("educator_id")
    .notNull()
    .references(() => userSchema.id),
});

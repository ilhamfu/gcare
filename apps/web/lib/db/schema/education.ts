import { sql } from "drizzle-orm";
import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { userSchema } from "./auth";

export const educationSchema = pgTable("educations", {
  id: uuid("id")
    .primaryKey()
    .default(sql`uuidv7()`),
  education_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
  encounter_code: text("encounter_code").notNull(),
  acceptance_accept: boolean("acceptance_accept").notNull(),
  acceptance_rejection_reason: text("acceptance_rejection_reason"),
  recipient_recipient: text("recipient_recipient").notNull(),
  recipient_recipient_name: text("recipient_recipient_name"),
  recipient_other_recipient: text("recipient_other_recipient"),
  method_value: text("method_value").notNull(),
  method_other: text("method_other"),
  media_value: text("media_value").notNull(),
  media_other: text("media_other"),
  media_code: text("media_code"),
  detail: text("detail"),
  evaluation: boolean("evalutaion").notNull(),
  topic_value: text("topic_value").notNull(),
  topic_other: text("topic_other"),
  challange_value: text("challange_value").array().default([]).notNull(),
  challange_other: text("challange_other"),
  educator_id: uuid("educator_id")
    .notNull()
    .references(() => userSchema.id),
});

export const educationTemplateSchema = pgTable("education_templates", {
  id: uuid("id")
    .primaryKey()
    .default(sql`uuidv7()`),
  name: text("name").notNull(),
  method_value: text("method_value").notNull(),
  method_other: text("method_other"),
  media_value: text("media_value").notNull(),
  media_other: text("media_other"),
  media_code: text("media_code"),
  detail: text("detail"),
  topic_value: text("topic_value").notNull(),
  topic_other: text("topic_other"),
});

export const educationVerificationSchema = pgTable("education_verifications", {
  education_id: uuid("education_id")
    .primaryKey()
    .unique()
    .references(() => educationSchema.id),
  signer_relation: text("signer_relation").notNull(),
  signer_other_relation: text("signer_other_relation"),
  signer_name: text("signer_name"),
  verification_method: text("verification_method").notNull(),
  proof: text("proof").notNull(),
});

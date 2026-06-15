import { sql } from "drizzle-orm";
import { jsonb, pgTable, text, uuid } from "drizzle-orm/pg-core";

export interface SessionPayload {
  challenge?: {
    state: string;
    nonce: string;
    codeVerifier: string;
  };
  onSuccessRedirect?: string;
  preVerification?: {
    encounterCode: string;
    signerRelation: string;
    signerName: string;
    otherSignerRelation: string;
    verificationType: string;
    defaultSelected: string[];
  };
  verifying?: {
    encounterCode: string;
    signerRelation: string;
    signerName: string;
    otherSignerRelation: string;
    verificationType: string;
    selected: string[];
  };
}

export interface FlashSessionPayload {}

export const userSchema = pgTable("users", {
  id: uuid("id")
    .primaryKey()
    .default(sql`uuidv7()`),
  name: text("name").notNull(),
  subject: uuid("subject").notNull().unique(),
  khanza_employee_id: text(),
});

export const sessionSchema = pgTable("sessions", {
  id: text("id").primaryKey(),
  user_id: uuid("user_id").references(() => userSchema.id),
  payload: jsonb("payload").$type<SessionPayload>(),
  flash: jsonb("flash").$type<FlashSessionPayload>().default({}),
  auth_token: jsonb("auth_token").$type<{
    refresh_token?: string;
    access_token: string;
  }>(),
});

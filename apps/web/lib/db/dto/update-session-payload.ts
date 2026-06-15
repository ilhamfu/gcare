import "server-only";

import { db } from "@/db";
import { SessionPayload, sessionSchema } from "@/db/schema";
import { eq } from "drizzle-orm";

export default async function updateSessionPayload(
  session: string,
  value: SessionPayload | null,
) {
  await db
    .update(sessionSchema)
    .set({
      payload: value,
    })
    .where(eq(sessionSchema.id, session));
}

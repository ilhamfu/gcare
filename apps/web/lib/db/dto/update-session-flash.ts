import "server-only";
import { eq } from "drizzle-orm";
import { db } from "..";
import { FlashSessionPayload, sessionSchema } from "../schema";

export async function updateSessionFlashPayload(
  session_id: string,
  payload: FlashSessionPayload | null,
) {
  await db
    .update(sessionSchema)
    .set({
      flash: payload,
    })
    .where(eq(sessionSchema.id, session_id));
}
export async function clearSessionFlashPayload(session_id: string) {
  await updateSessionFlashPayload(session_id, null);
}

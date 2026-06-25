import "server-only";
import { db } from "..";
import { educationSchema } from "../schema";
import { eq } from "drizzle-orm";

export async function deleteEducationByIdDto(id: string) {
  const data = await db
    .delete(educationSchema)
    .where(eq(educationSchema.id, id))
    .returning({ id: educationSchema.id });

  if (data.at(0)?.id !== id) return { success: false };
  return { success: true };
}

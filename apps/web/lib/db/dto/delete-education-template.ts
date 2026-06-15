import "server-only";
import { db } from "..";
import { educationTemplateSchema } from "../schema";
import { eq } from "drizzle-orm";

export async function deleteEducationTemplateById(id: string) {
  const data = await db
    .delete(educationTemplateSchema)
    .where(eq(educationTemplateSchema.id, id))
    .returning({ id: educationTemplateSchema.id });

  if (data.at(0)?.id !== id) throw new Error("Gagal menghapus data edukasi");
}

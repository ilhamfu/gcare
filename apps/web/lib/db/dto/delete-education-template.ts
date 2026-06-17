import "server-only";
import { db } from "..";
import { educationTemplateSchema } from "../schema";
import { eq, inArray } from "drizzle-orm";

export async function deleteEducationTemplateById(id: string) {
  const data = await db
    .delete(educationTemplateSchema)
    .where(eq(educationTemplateSchema.id, id))
    .returning({ id: educationTemplateSchema.id });

  if (data.at(0)?.id !== id) return { success: false };
  return { success: true };
}

export async function deleteManyEducationTemplateById(id: string[]) {
  const ids = new Set(
    await db
      .select({ id: educationTemplateSchema.id })
      .from(educationTemplateSchema)
      .where(inArray(educationTemplateSchema.id, id)),
  );
  if (ids.size !== id.length)
    return {
      success: false,
      message: { id: "Template yang dihapus tidak sesuai" },
    };

  await db
    .delete(educationTemplateSchema)
    .where(inArray(educationTemplateSchema.id, id))
    .returning({ id: educationTemplateSchema.id });

  return { success: true };
}

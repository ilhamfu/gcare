"use server";
import { getOrAssertAuth } from "@/auth";
import { deleteManyEducationTemplateById } from "@/db/dto/delete-education-template";

export async function deleteManyEducationTemplate(id: string[]) {
  await getOrAssertAuth();
  return await deleteManyEducationTemplateById(id);
}

"use server";
import { getOrAssertAuth } from "@/auth";
import { deleteEducationTemplateById } from "@/db/dto/delete-education-template";
import { refresh } from "next/cache";

export async function deleteEducationTemplate(id: string) {
  await getOrAssertAuth();
  await deleteEducationTemplateById(id);

  return refresh();
}

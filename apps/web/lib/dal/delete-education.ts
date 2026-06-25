"use server";
import { getOrAssertAuth } from "@/auth";
import { deleteEducationByIdDto } from "@/db/dto/delete-education";
import { refresh } from "next/cache";

export async function deleteEducationById(id: string) {
  await getOrAssertAuth();
  refresh();
  return await deleteEducationByIdDto(id);
}

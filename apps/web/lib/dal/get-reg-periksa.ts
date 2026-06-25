"use server";

import { getAllRegPeriksaDto } from "@/khanza";
export async function getAllRegPeriksa(
  params: {
    date_from?: string;
    date_to?: string;
    poli_bangsal?: string;
    search_query?: string;
  } = {},
) {
  const data = await getAllRegPeriksaDto(params);
  return data;
}

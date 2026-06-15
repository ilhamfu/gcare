"use server";

import { getRegPeriksaByNoRawat } from "@/khanza";
import { notFound } from "next/navigation";
import { cache } from "react";

export const getRegPeriksaOrNotFound = cache(async function (no_rawat: string) {
  const data = await getRegPeriksaByNoRawat(no_rawat);

  if (!data) throw notFound();

  return data;
});

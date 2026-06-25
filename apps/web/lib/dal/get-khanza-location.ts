"use server";

import { getAllBangsalDto, getAllPoliklinikDto } from "@/khanza";
import { cache, lazy } from "react";

export const getKhanzaLocation = cache(async () => {
  const [poli, bangsal] = await Promise.all([
    getAllPoliklinikDto(),
    getAllBangsalDto(),
  ]);

  return [
    {
      value: "Poliklinik",
      items: poli.map((item) => ({
        value: item.kd_poli,
        label: item.nm_poli ?? "",
      })),
    },
    {
      value: "Bangsal",
      items: bangsal.map((item) => ({
        value: item.kd_bangsal,
        label: item.nm_bangsal,
      })),
    },
  ];
});

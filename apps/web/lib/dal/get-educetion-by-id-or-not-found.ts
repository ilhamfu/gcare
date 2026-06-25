"use server";

import { getOrAssertAuth } from "@/auth";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { getEducationByIdAndEncounter } from "@/db/dto/get-education-by-id-and-encounter";
import { notFound } from "next/navigation";
import { assertInitialStudy } from "./assert-initial-study";
import { cache } from "react";

export const getEducationsByIdOrNotFound = cache(
  async (encounter_code: string, id: string) => {
    console.log({ getEducation: "called" });
    await getOrAssertAuth();
    await getRegPeriksaOrNotFound(encounter_code);
    await assertInitialStudy(encounter_code);

    const data = await getEducationByIdAndEncounter(encounter_code, id);

    if (!data) return notFound();

    return data;
  },
);

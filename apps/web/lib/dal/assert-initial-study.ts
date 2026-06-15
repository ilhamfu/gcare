"use server";

import { getOrAssertAuth } from "@/auth";
import { getInitialStudyByEncounterCode } from "@/db/dto/get-initial-study";
import { cache } from "react";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import {
  InitialStudyAlreadExistsError,
  InitialStudyNotFoundError,
} from "./error";

export const getInitialStudy = cache(async (encounter_code: string) => {
  const data = await getInitialStudyByEncounterCode(encounter_code);
  return data;
});

export async function assertInitialStudyEmpty(encounter_code: string) {
  await getOrAssertAuth();

  const rp = await getRegPeriksaOrNotFound(encounter_code);
  const data = await getInitialStudy(rp.no_rawat);
  if (data) throw new InitialStudyAlreadExistsError(rp.no_rawat);
}

export async function assertInitialStudy(encounter_code: string) {
  await getOrAssertAuth();
  const rp = await getRegPeriksaOrNotFound(encounter_code);
  const data = await getInitialStudy(rp.no_rawat);

  if (!data) throw new InitialStudyNotFoundError(rp.no_rawat);
  return data;
}

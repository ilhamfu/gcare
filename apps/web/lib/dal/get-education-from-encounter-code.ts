"use server";

import { getOrAssertAuth } from "@/auth";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { assertInitialStudy } from "./assert-initial-study";
import { getEducationsByEncounterCodeDto } from "@/db/dto/get-education-by-encounter-code";

export async function getEducationFromEncounterCode(encounter_code: string) {
  await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);
  return await getEducationsByEncounterCodeDto(encounter_code);
}

export async function getUnverifiedEducationFromEncounterCode(
  encounter_code: string,
  verfied?: boolean,
) {
  await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);
  return await getEducationsByEncounterCodeDto(encounter_code, verfied);
}
export async function getVerifiedEducationFromEncounterCode(
  encounter_code: string,
) {
  await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);
  return await getEducationsByEncounterCodeDto(encounter_code, true);
}

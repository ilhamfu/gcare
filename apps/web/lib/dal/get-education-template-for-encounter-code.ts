"use server";

import { getOrAssertAuth } from "@/auth";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { assertInitialStudy } from "./assert-initial-study";
import {
  getEducationTemplateByIdDto,
  getEducationTemplatesForEncounterCodeDto,
} from "@/db/dto/get-education-template-for-encounter-code";

export async function getEducationTemplatesForEncounterCode(
  encounter_code: string,
) {
  await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);
  return await getEducationTemplatesForEncounterCodeDto(encounter_code);
}

export async function getEducationTemplateById(
  encounter_code: string,
  template_id: string,
) {
  await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);
  return await getEducationTemplateByIdDto(template_id);
}

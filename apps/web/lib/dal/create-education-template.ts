"use server";
import { getOrAssertAuth } from "@/auth";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { assertInitialStudy } from "./assert-initial-study";
import { EducationTemplateOutput } from "@/schema/education-template";
import { createEducationTemplateDto } from "@/db/dto/create-education-template";

export const createEducationTemplate = async (
  encounter_code: string,
  data: EducationTemplateOutput,
) => {
  await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);

  await assertInitialStudy(encounter_code);

  await createEducationTemplateDto(data);
};

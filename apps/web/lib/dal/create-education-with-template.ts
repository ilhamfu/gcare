"use server";
import { getOrAssertAuth } from "@/auth";
import { RegularEducationSchemaOutput } from "@/schema/regular-education";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { assertInitialStudy } from "./assert-initial-study";
import { createEducationWithTemplateDto } from "@/db/dto/create-education-with-template";

export const createEducationWithTemplate = async (
  encounter_code: string,
  data: RegularEducationSchemaOutput,
  template_id: string[],
) => {
  const session = await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);

  await createEducationWithTemplateDto(
    session.user.id,
    encounter_code,
    data,
    template_id,
  );

  return { success: true };
};

"use server";
import { getOrAssertAuth } from "@/auth";
import { RegularEducationSchemaOutput } from "@/schema/regular-education";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { assertInitialStudy } from "./assert-initial-study";
import { createEducationWithTemplateDto } from "@/db/dto/create-education-with-template";
import { revalidatePath } from "next/cache";

export const createEducationWithTemplate = async (
  encounter_code: string,
  data: RegularEducationSchemaOutput,
  template_id: string[],
) => {
  const session = await getOrAssertAuth();
  const rp = await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);

  const res = await createEducationWithTemplateDto(
    session.user.id,
    encounter_code,
    data,
    template_id,
  );

  if (res.success) {
    revalidatePath(`/edukasi/${rp.no_rawat}/data`);
  }

  return res;
};

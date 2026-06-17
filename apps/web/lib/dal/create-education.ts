"use server";
import { getOrAssertAuth } from "@/auth";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { assertInitialStudy } from "./assert-initial-study";
import { SingleEducationFormRecipientOutput } from "@/schema/single-education";
import { createEducationDto } from "@/db/dto/create-education";
import { revalidatePath } from "next/cache";

export const createEducation = async (
  encounter_code: string,
  data: SingleEducationFormRecipientOutput,
) => {
  const session = await getOrAssertAuth();
  const rp = await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);

  const createdId = await createEducationDto(
    session.user.id,
    encounter_code,
    data,
  );
  revalidatePath(`/edukasi/${rp.no_rawat}/data`);

  return { success: true, createdId };
};

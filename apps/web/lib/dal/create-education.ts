"use server";
import { getOrAssertAuth } from "@/auth";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { assertInitialStudy } from "./assert-initial-study";
import { SingleEducationFormRecipientOutput } from "@/schema/single-education";
import { createEducationDto } from "@/db/dto/create-education";
import { redirect } from "next/navigation";

export const createEducation = async (
  encounter_code: string,
  data: SingleEducationFormRecipientOutput,
) => {
  const session = await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);

  const createdId = await createEducationDto(
    session.user.id,
    encounter_code,
    data,
  );

  return { success: true, createdId };
};

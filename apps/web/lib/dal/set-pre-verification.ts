"use server";
import { getOrAssertAuth } from "@/auth";
import { PreVerificationOutput } from "@/schema/pre-verification";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { assertInitialStudy } from "./assert-initial-study";
import updateSessionPayload from "@/db/dto/update-session-payload";

export const setPreVerfication = async (
  encounter_code: string,
  pre_verification_data: PreVerificationOutput,
  selected: string[],
) => {
  const session = await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);

  await updateSessionPayload(session.id, {
    ...session.payload,
    preVerification: {
      encounterCode: encounter_code,
      defaultSelected: selected,
      ...pre_verification_data,
    },
  });

  return {
    success: true,
  };
};

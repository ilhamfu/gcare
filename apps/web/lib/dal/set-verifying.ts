"use server";
import { getOrAssertAuth } from "@/auth";
import { PreVerificationOutput } from "@/schema/pre-verification";
import { getRegPeriksaOrNotFound } from "./get-reg-periksa-or-not-found";
import { assertInitialStudy } from "./assert-initial-study";
import updateSessionPayload from "@/db/dto/update-session-payload";

export const setVerifying = async (
  encounter_code: string,
  pre_verification_data: PreVerificationOutput,
  selected: string[],
) => {
  const session = await getOrAssertAuth();
  await getRegPeriksaOrNotFound(encounter_code);
  await assertInitialStudy(encounter_code);

  await updateSessionPayload(session.id, {
    ...session.payload,
    verifying: {
      encounterCode: encounter_code,
      selected,
      ...pre_verification_data,
    },
  });

  return {
    success: true,
  };
};

import { getOrAssertAuth } from "@/auth";
import { PreVerificationNotFound } from "./error";

export const getOrAssertPreVerification = async (encounter_code: string) => {
  const session = await getOrAssertAuth();
  const preVerification = session?.payload?.preVerification;
  if (!preVerification || preVerification.encounterCode !== encounter_code)
    throw new PreVerificationNotFound(encounter_code);
  return preVerification;
};

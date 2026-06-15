import "server-only";
import { db } from "..";
import { educationVerificationSchema } from "../schema";
import { VerificationOutput } from "@/schema/verify-education";
export async function verifyEducations({
  educationIds,
  signerRelation,
  signerName,
  otherSignerRelation,
  verificationMethod,
}: VerificationOutput) {
  return db.insert(educationVerificationSchema).values(
    educationIds.map((item) => ({
      education_id: item,
      proof: "",
      verification_method: verificationMethod,
      signer_relation: signerRelation,
      signer_name: signerName,
      signer_other_relation: otherSignerRelation,
    })),
  );
}

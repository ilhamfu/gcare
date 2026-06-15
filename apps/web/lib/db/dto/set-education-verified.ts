import "server-only";
import { VerificationOutput } from "@/schema/verify-education";
import { db } from "..";
import { educationVerificationSchema, temporaryFileSchema } from "../schema";
import { eq } from "drizzle-orm";

export async function setEducationVerifiedDto(
  education: VerificationOutput,
  proof_url: string,
) {
  await db.transaction(async (tx) => {
    await tx.insert(educationVerificationSchema).values(
      education.educationIds.map((item) => ({
        proof: proof_url,
        signer_relation: education.signerRelation,
        signer_name: education.signerName,
        signer_other_relation: education.otherSignerRelation,
        education_id: item,
        verification_method: "camera",
      })),
    );
    await tx
      .update(temporaryFileSchema)
      .set({ consumed: true })
      .where(eq(temporaryFileSchema.id, education.proof));
  });
}

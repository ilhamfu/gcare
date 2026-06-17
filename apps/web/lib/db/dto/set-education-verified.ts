import "server-only";
import { VerificationOutput } from "@/schema/verify-education";
import { db } from "..";
import {
  educationSchema,
  educationVerificationSchema,
  temporaryFileSchema,
} from "../schema";
import { and, eq, inArray, isNull } from "drizzle-orm";

export async function setEducationVerifiedDto(
  education: VerificationOutput,
  proof_url: string,
) {
  const ids = await db
    .select({ id: educationSchema.id })
    .from(educationSchema)
    .leftJoin(
      educationVerificationSchema,
      eq(educationVerificationSchema.education_id, educationSchema.id),
    )
    .where(
      and(
        isNull(educationVerificationSchema.education_id),
        inArray(educationSchema.id, education.educationIds),
      ),
    )
    .then((e) => e.map((i) => i.id));
  const idSet = new Set(ids);

  if (idSet.size !== education.educationIds.length) {
    return {
      success: false,
      errors: {
        educationIds: "Edukasi yang akan diverifikasi tidak valid",
      },
    };
  }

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

  return { success: true };
}

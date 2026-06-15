import { z } from "zod/v4";

export const PreVerificationSchema = z
  .object({
    verificationType: z.enum(["camera", "signature"]),
    signerRelation: z.literal([
      "only-patient",
      "parent",
      "child",
      "spouse",
      "other",
    ]),
    signerName: z.string(),
    otherSignerRelation: z.string(),
  })
  .superRefine((body, ctx) => {
    if (
      body.signerRelation !== "only-patient" &&
      body.signerName.length === 0
    ) {
      ctx.addIssue({
        code: "too_small",
        message: "Nama penerima edukasi tidak boleh kosong",
        input: body.signerRelation,
        minimum: 1,
        origin: "string",
        path: ["signerName"],
      });
    }

    if (
      body.signerRelation === "other" &&
      body.otherSignerRelation.length === 0
    ) {
      ctx.addIssue({
        code: "too_small",
        message: "Relasi pasien tidak boleh kosong",
        input: body.otherSignerRelation,
        minimum: 1,
        origin: "string",
        path: ["otherSignerRelation"],
      });
    }

    return z.NEVER;
  });
export type PreVerificationOutput = z.output<typeof PreVerificationSchema>;

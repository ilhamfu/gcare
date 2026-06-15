import { ALLOWED_ORIGINS } from "@/config";
import { z } from "zod/v4";

const VerificationProofSchema = z
  .url()
  .superRefine((args, ctz) => {
    const url = new URL(args);

    if (!ALLOWED_ORIGINS.includes(url.origin)) {
      ctz.addIssue({
        code: "invalid_value",
        message: "Link bukti tidak sesuai format",
        values: ALLOWED_ORIGINS,
        input: args,
        origin: "string",
      });
    }
    if (!url.pathname.startsWith("/upload")) {
      ctz.addIssue({
        code: "invalid_value",
        message: "Link bukti tidak sesuai format",
        values: ["/upload/{...path}/{id}"],
        input: args,
        origin: "string",
      });
    }

    const items = url.pathname.split("/");
    if (!items[items.length - 1]) {
      ctz.addIssue({
        code: "invalid_value",
        message: "Link bukti tidak sesuai format",
        values: ["/upload/{...path}/{id}"],
        input: args,
        origin: "string",
      });
    }

    return z.NEVER;
  })
  .transform((e) => {
    const items = new URL(e).pathname.split("/");
    return items[items.length - 1];
  })
  .nonoptional();

export const VerificationSchema = z
  .object({
    educationIds: z
      .string()
      .array()
      .min(1, "Harus ada 1 edukasi yang diverifikasi"),
    verificationMethod: z.pipe(z.string(), z.enum(["camera", "signature"])),
    signerRelation: z.pipe(
      z.string(),
      z.literal(["only-patient", "parent", "child", "spouse", "other"]),
    ),
    signerName: z.string(),
    otherSignerRelation: z.string(),
    proof: VerificationProofSchema,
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
export type VerificationOutput = z.output<typeof VerificationSchema>;
export type VerificationInput = z.input<typeof VerificationSchema>;

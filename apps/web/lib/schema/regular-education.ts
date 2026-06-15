import { z } from "zod/v4";

export const SingleEducationFormAcceptanceSchema = z
  .object({
    accept: z.boolean(),
    reason: z.string(),
  })
  .refine(
    ({ accept, reason }) => {
      return accept || reason.length > 0;
    },
    {
      message:
        "Alasan penolakan harus di isi jika pasien tidak bersedia di edukasi",
      path: ["reason"],
    },
  );

const SingleEducationFormRecipientSchema = z
  .object({
    recipient: z.literal([
      "only-patient",
      "parent",
      "child",
      "spouse",
      "other",
    ]),
    recipientName: z.string(),
    otherRecipientRelation: z.string(),
  })
  .superRefine((body, ctx) => {
    if (body.recipient !== "only-patient" && body.recipientName.length === 0) {
      ctx.addIssue({
        code: "too_small",
        message: "Nama penerima edukasi tidak boleh kosong",
        input: body.recipient,
        minimum: 1,
        origin: "string",
        path: ["recipientName"],
      });
    }

    if (
      body.recipient === "other" &&
      body.otherRecipientRelation.length === 0
    ) {
      ctx.addIssue({
        code: "too_small",
        message: "Relasi pasien tidak boleh kosong",
        input: body.recipient,
        minimum: 1,
        origin: "string",
        path: ["otherRecipientRelation"],
      });
    }

    return z.NEVER;
  });

export const RegularEducationSchema = z.object({
  date: z.iso.date(),
  time: z.iso.time("Format jam salah"),
  acceptance: SingleEducationFormAcceptanceSchema,
  recipient: SingleEducationFormRecipientSchema,
  evaluation: z.string().transform((e) => e === "yes"),
  challenges: z.object({
    selected: z.string().array(),
    other: z.string(),
  }),
});

export type RegularEducationSchemaOutput = z.output<
  typeof RegularEducationSchema
>;

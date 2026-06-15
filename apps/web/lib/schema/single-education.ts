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

const SingleEducationFormTopicSchema = z
  .object({
    value: z.string(),
    other: z.string(),
  })
  .refine(({ value }) => value !== "", {
    message: "Topik edukasi harus dipilih",
    abort: true,
  })
  .refine(({ value, other }) => value !== "other" || other.length > 0, {
    message: "Topik edukasi harus di isi",
  });
const SingleEducationFormMethodSchema = z
  .object({
    value: z.string(),
    other: z.string(),
  })
  .refine(({ value }) => value !== "", {
    message: "Metode Edukasi harus dipilih",
    abort: true,
  })
  .refine(({ value, other }) => value !== "other" || other.length > 0, {
    message: "Metode Edukasi Lain tidak boleh kosong",
  });
const SingleEducationFormMediaSchema = z
  .object({
    value: z.string(),
    other: z.string(),
  })
  .refine(({ value }) => value !== "", {
    message: "Media Edukasi harus dipilih",
    abort: true,
  })
  .refine(({ value, other }) => value !== "other" || other.length > 0, {
    message: "Media Edukasi Lain tidak boleh kosong",
  });

export const SingleEducationFormSchema = z.object({
  date: z.iso.date(),
  time: z.iso.time("Format jam salah"),
  acceptance: SingleEducationFormAcceptanceSchema,
  recipient: SingleEducationFormRecipientSchema,
  topic: SingleEducationFormTopicSchema,
  method: SingleEducationFormMethodSchema,
  media: SingleEducationFormMediaSchema,
  evaluation: z.string().transform((e) => e === "yes"),
  challenges: z.object({
    selected: z.string().array(),
    other: z.string(),
  }),
  detail: z.string(),
  media_code: z.string(),
});

export type SingleEducationFormRecipientOutput = z.output<
  typeof SingleEducationFormSchema
>;

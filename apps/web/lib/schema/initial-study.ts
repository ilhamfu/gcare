import { z } from "zod/v4";

export const InitialStudyFormAcceptanceSchema = z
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

const InitialStudyFormRecipientSchema = z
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

const InitialStudyFormMethodSchema = z
  .object({
    value: z.string(),
    other: z.string(),
  })
  .refine(({ value }) => value !== "", {
    message: "Metode Edukasi harus dipilih",
    abort: true,
    path: ["value"],
  })
  .refine(({ value, other }) => value !== "other" || other.length > 0, {
    message: "Metode Edukasi Lain tidak boleh kosong",
    path: ["other"],
  });

const InitialStudyFormEducationSchema = z
  .object({
    value: z.string(),
    other: z.string(),
  })
  .refine(({ value }) => value !== "", {
    message: "Tingkat Pendidikan penerima edukasi tidak boleh kosong",
    path: ["value"],
  })
  .refine(({ value, other }) => value !== "other" || other.length > 0, {
    path: ["other"],

    message: "Tingkat Pendidikan lainnya harus diisi",
  });

const InitialStudyFormLanguageSchema = z
  .object({
    main: z.string(),
    other: z.string(),
  })

  .refine(({ main }) => main !== "", {
    message: "Bahasa penerima edukasi harus diisi",
    path: ["main"],
    abort: true,
  })
  .refine(({ main, other }) => main === "main" || other.length > 0, {
    path: ["other"],
    message: "Bahasa penerima edukasi tidak boleh kosong",
  });
const InitialStudyFormReligionSchema = z
  .object({
    value: z.string(),
    other: z.string(),
  })

  .refine(({ value: religion }) => religion !== "", {
    message: "Agama penerima edukasi harus diisi",
    abort: true,
    path: ["value"],
  })
  .refine(
    ({ value: religion, other: other_religion }) =>
      religion !== "other" || other_religion.length > 0,
    {
      message: "Agama penerima edukasi tidak boleh kosong",
      path: ["other"],
    },
  );
export const InitialStudyFormSchema = z.object({
  date: z.iso.date(),
  time: z.iso.time("Foramt jam harus diisi"),
  acceptance: InitialStudyFormAcceptanceSchema,
  recipient: InitialStudyFormRecipientSchema,
  method: InitialStudyFormMethodSchema,
  education: InitialStudyFormEducationSchema,
  literature: z.string().nonempty("Kemampuan Baca Tulis harus diisi"),
  language: InitialStudyFormLanguageSchema,
  need_translator: z.boolean(),
  need_interpreter: z.boolean(),
  living_place: z.string(),
  religion: InitialStudyFormReligionSchema,
  believe_value: z.string(),
  challanges: z.object({
    selected: z.string().array(),
    other: z.string(),
  }),
  care: z.object({
    selected: z.string().array(),
    other: z.string(),
  }),
});

export type InitialStudyFormOutput = z.output<typeof InitialStudyFormSchema>;

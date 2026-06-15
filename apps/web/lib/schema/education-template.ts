import { z } from "zod/v4";

const EducationTemplateTopicSchema = z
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
const EducationTemplateMethodSchema = z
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
const EducationTemplateMediaSchema = z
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

export const EducationTemplateSchema = z.object({
  name: z.string().min(1, "Nama template tidak boleh kosong"),
  topic: EducationTemplateTopicSchema,
  method: EducationTemplateMethodSchema,
  media: EducationTemplateMediaSchema,
  detail: z.string(),
  media_code: z.string(),
});

export type EducationTemplateOutput = z.output<typeof EducationTemplateSchema>;

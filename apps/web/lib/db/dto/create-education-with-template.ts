import "server-only";
import { db } from "..";
import { educationSchema, educationTemplateSchema } from "../schema";
import { RegularEducationSchemaOutput } from "@/schema/regular-education";
import { inArray } from "drizzle-orm";
import dayjs from "dayjs";
export async function createEducationWithTemplateDto(
  educator_id: string,
  encounter_code: string,
  data: RegularEducationSchemaOutput,
  template_ids: string[],
) {
  const templates = await db
    .select()
    .from(educationTemplateSchema)
    .where(inArray(educationTemplateSchema.id, template_ids));

  const templateSets = new Set(templates.map((e) => e.id));

  if (templateSets.size! == template_ids.length) {
    return {
      success: false,
      message: "Template yang di gunakan tidak sesuai",
    };
  }

  const createdIds = await db
    .insert(educationSchema)
    .values(
      templates.map(({ id: _, ...item }) => ({
        ...item,
        education_at: dayjs(`${data.date} ${data.time}`).toDate(),
        encounter_code,
        acceptance_accept: data.acceptance.accept,
        acceptance_rejection_reason: data.acceptance.reason,
        recipient_recipient: data.recipient.recipient,
        recipient_other_recipient: data.recipient.otherRecipientRelation,
        recipient_recipient_name: data.recipient.recipientName,
        evaluation: data.evaluation,
        challange_other: data.challenges.other,
        challange_value: data.challenges.selected,
        educator_id,
      })),
    )
    .returning({ id: educationSchema.id })
    .then((res) => res.map((e) => e.id));

  return { success: true, createdIds };
}

import "server-only";
import { db } from "..";
import { educationSchema } from "../schema";
import { SingleEducationFormRecipientOutput } from "@/schema/single-education";
import dayjs from "dayjs";
export function createEducationDto(
  educator_id: string,
  encounter_code: string,
  data: SingleEducationFormRecipientOutput,
) {
  return db
    .insert(educationSchema)
    .values({
      encounter_code,
      education_at: dayjs(`${data.date} ${data.time}`).toDate(),
      acceptance_accept: data.acceptance.accept,
      acceptance_rejection_reason: data.acceptance.reason,
      method_value: data.method.value,
      method_other: data.method.other,
      recipient_recipient: data.recipient.recipient,
      recipient_other_recipient: data.recipient.otherRecipientRelation,
      recipient_recipient_name: data.recipient.recipientName,
      topic_value: data.topic.value,
      topic_other: data.topic.other,
      evaluation: data.evaluation,
      media_value: data.media.value,
      media_other: data.media.other,
      challange_other: data.challenges.other,
      challange_value: data.challenges.selected,
      detail: data.detail,
      media_code: data.media_code,
      educator_id,
    })
    .returning({ id: educationSchema.id })
    .then((result) => result.at(0)!.id);
}

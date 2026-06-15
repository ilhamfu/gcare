import "server-only";
import { db } from "@/db";
import { initialStudySchema } from "@/db/schema";
import { InitialStudyFormOutput } from "@/schema/initial-study";
import dayjs from "dayjs";

export default async function createInitialStudyDto(
  user_id: string,
  encounter_code: string,
  data: InitialStudyFormOutput,
) {
  await db.insert(initialStudySchema).values({
    education_at: dayjs(`${data.date} ${data.time}`).toDate(),
    encounter_code: encounter_code,
    acceptance_accept: data.acceptance.accept,
    acceptance_rejection_reason: data.acceptance.reason,
    believe_value: data.believe_value,
    education_value: data.education.value,
    language_main: data.language.main,
    method_value: data.method.value,
    recipient_recipient: data.recipient.recipient,
    religion_value: data.religion.value,
    care_other: data.care.other,
    care_value: data.care.selected,
    challange_other: data.challanges.other,
    challange_value: data.challanges.selected,
    education_other: data.education.other,
    language_other: data.language.other,
    literature: data.literature,
    method_other: data.method.other,
    recipient_other_recipient: data.recipient.otherRecipientRelation,
    recipient_recipient_name: data.recipient.recipientName,
    religion_other: data.religion.other,
    need_interpreter: data.need_interpreter,
    need_translator: data.need_translator,
    living_with: data.living_place,
    educator_id: user_id,
  });
}

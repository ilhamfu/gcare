import "server-only";
import { db } from "..";

export async function getEducationByIdAndEncounter(
  encounter_code: string,
  education_id: string,
) {
  const data = await db.query.educationSchema.findFirst({
    columns: {
      id: true,
      education_at: true,
      encounter_code: true,
      acceptance_accept: true,
      acceptance_rejection_reason: true,
      recipient_recipient: true,
      recipient_recipient_name: true,
      recipient_other_recipient: true,
      method_value: true,
      method_other: true,
      media_value: true,
      media_other: true,
      media_code: true,
      detail: true,
      evaluation: true,
      topic_value: true,
      topic_other: true,
      challange_value: true,
      challange_other: true,
    },
    with: {
      verification: {
        columns: {
          signer_other_relation: true,
          signer_name: true,
          proof: true,
          signer_relation: true,
          verification_method: true,
          education_id: true,
        },
      },

      educator: {
        columns: {
          id: true,
          name: true,
          khanza_employee_id: true,
        },
      },
    },
    where: {
      encounter_code,
      id: education_id,
    },
  });
  return data;
}

import "server-only";
import { db } from "..";

export const getEducationsByEncounterCodeDto = async (
  encounter_code: string,
  verified?: boolean,
) => {
  const q = db.query.educationSchema.findMany({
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
          proof: true,
          signer_relation: true,
          signer_other_relation: true,
          signer_name: true,
          verification_method: true,
        },
      },
      educator: {
        columns: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      education_at: "desc",
    },
    where: {
      encounter_code,
      verification: verified,
    },
  });
  const data = await q;
  return data;
};

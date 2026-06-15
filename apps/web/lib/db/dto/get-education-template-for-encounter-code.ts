import "server-only";
import { db } from "..";

export const getEducationTemplatesForEncounterCodeDto = async (
  encounter_code: string,
) => {
  const data = await db.query.educationTemplateSchema.findMany({
    columns: {
      id: true,
      method_value: true,
      method_other: true,
      media_value: true,
      media_other: true,
      media_code: true,
      topic_value: true,
      topic_other: true,
      name: true,
      detail: true,
    },
    orderBy: {
      name: "asc",
    },
  });
  return data;
};

export const getEducationTemplateByIdDto = async (template_id: string) => {
  const data = await db.query.educationTemplateSchema.findFirst({
    columns: {
      id: true,
      method_value: true,
      method_other: true,
      media_value: true,
      media_other: true,
      media_code: true,
      topic_value: true,
      topic_other: true,
      name: true,
      detail: true,
    },
    orderBy: {
      name: "asc",
    },
    where: {
      id: template_id,
    },
  });
  return data;
};

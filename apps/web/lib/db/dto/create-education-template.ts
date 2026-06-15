import "server-only";
import { db } from "..";
import { educationTemplateSchema } from "../schema";
import { EducationTemplateOutput } from "@/schema/education-template";
export function createEducationTemplateDto(data: EducationTemplateOutput) {
  return db
    .insert(educationTemplateSchema)
    .values({
      name: data.name,
      method_value: data.method.value,
      method_other: data.method.other,
      topic_value: data.topic.value,
      topic_other: data.topic.other,
      media_value: data.media.value,
      media_other: data.media.other,
      detail: data.detail,
      media_code: data.media_code,
    })
    .returning({ id: educationTemplateSchema.id })
    .then((result) => result.at(0)!.id);
}

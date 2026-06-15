import { formOptions } from "@tanstack/react-form";
import { EducationTemplateSchema } from "@/schema/education-template";

export const educationTemplateFormOption = formOptions({
  formId: "single-education-form",
  validators: {
    onChange: EducationTemplateSchema,
    onSubmit: EducationTemplateSchema,
  },
  defaultValues: {
    name: "",
    method: {
      value: "",
      other: "",
    },
    media: {
      value: "none",
      other: "",
    },
    media_code: "",
    detail: "",

    topic: {
      value: "",
      other: "",
    },
  },
});

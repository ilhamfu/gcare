import { formOptions } from "@tanstack/react-form";
import { SingleEducationFormSchema } from "@/schema/single-education";
import dayjs from "dayjs";

export const singleEducationFormOptions = formOptions({
  formId: "single-education-form",
  validators: {
    onChange: SingleEducationFormSchema,
    onSubmit: SingleEducationFormSchema,
  },
  defaultValues: {
    date: dayjs().format("YYYY-MM-DD"),
    time: "",
    acceptance: {
      accept: true,
      reason: "",
    },
    recipient: {
      recipient: "only-patient",
      recipientName: "",
      otherRecipientRelation: "",
    },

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
    challenges: {
      selected: [] as string[],
      other: "",
    },
    evaluation: "yes",
  },
});

import { formOptions } from "@tanstack/react-form";
import dayjs from "dayjs";
import { RegularEducationSchema } from "@/schema/regular-education";

export const regularEducationFormOption = formOptions({
  formId: "regular-education-form",
  validators: {
    onChange: RegularEducationSchema,
    onSubmit: RegularEducationSchema,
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
    challenges: {
      selected: [] as string[],
      other: "",
    },
    evaluation: "yes",
  },
});

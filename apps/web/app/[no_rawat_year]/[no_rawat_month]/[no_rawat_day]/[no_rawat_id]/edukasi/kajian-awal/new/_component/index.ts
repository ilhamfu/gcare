import { InitialStudyFormSchema } from "@/schema/initial-study";
import { formOptions } from "@tanstack/react-form";
import dayjs from "dayjs";

export const initialStudyFormOptions = formOptions({
  validators: {
    onChange: InitialStudyFormSchema,
    onSubmit: InitialStudyFormSchema,
  },
  formId: "InitialStudyForm",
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
      value: "verbal",
      other: "",
    },
    education: {
      value: "",
      other: "",
    },
    literature: "",
    language: {
      main: "",
      other: "",
    },
    need_translator: false,
    need_interpreter: false,
    living_place: "self",
    religion: {
      value: "",
      other: "",
    },
    believe_value: "",
    challanges: { selected: [] as string[], other: "" },
    care: { selected: [] as string[], other: "" },
  },
});

import { withForm } from "@/form";
import { initialStudyFormOptions } from "..";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Select } from "@repo/ui/components/input/select";
const TINGKAT_PENDIDIKAN = [
  { value: "", label: "-" },
  { value: "ts", label: "TS" },
  { value: "tk", label: "TK" },
  { value: "sd", label: "SD" },
  { value: "smp", label: "SMP" },
  { value: "sma", label: "SMA" },
  { value: "d1", label: "D1" },
  { value: "d2", label: "D2" },
  { value: "d3", label: "D3" },
  { value: "d4", label: "D4" },
  { value: "s1", label: "S1" },
  { value: "s2", label: "S2" },
  { value: "s3", label: "S3" },
  { value: "other", label: "Lainnya" },
];
export const EducationField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="education.value">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel htmlFor={field.name}>Tingkat Pendidikan</FieldLabel>
              <Select
                aria-invalid={isInvalid}
                name={field.name}
                id={field.name}
                onValueChange={(e) => {
                  field.handleChange(e ?? "");
                  if (e !== "other") {
                    field.form.setFieldValue("education.other", "");
                  } else {
                    field.form.setFieldMeta("education.other", (e) => ({
                      ...e,
                      isTouched: true,
                    }));
                  }
                }}
                value={field.state.value}
                placeholder="-"
                variant="sm"
                items={TINGKAT_PENDIDIKAN}
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

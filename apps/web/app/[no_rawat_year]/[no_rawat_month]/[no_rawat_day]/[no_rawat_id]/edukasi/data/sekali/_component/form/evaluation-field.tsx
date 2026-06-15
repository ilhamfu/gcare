import { withForm } from "@/form";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Select } from "@repo/ui/components/input/select";
import { singleEducationFormOptions } from "./base";

const KEMAMPUAN_BACA_TULIS = [
  { value: "yes", label: "Sudah Mengerti" },
  { value: "no", label: "Belum Mengerti" },
];
export const EvaluationField = withForm({
  ...singleEducationFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="evaluation">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field className={className}>
              <FieldLabel htmlFor={field.name}>Hasil Evaluasi</FieldLabel>
              <Select
                id={field.name}
                name={field.name}
                onValueChange={(e) => field.handleChange(e ?? "")}
                value={field.state.value}
                placeholder="-"
                variant="sm"
                aria-invalid={isInvalid}
                items={KEMAMPUAN_BACA_TULIS}
              />

              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

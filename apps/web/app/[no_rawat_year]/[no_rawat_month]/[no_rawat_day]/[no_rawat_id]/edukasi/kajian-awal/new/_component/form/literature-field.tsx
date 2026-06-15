import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Select } from "@repo/ui/components/input/select";

const KEMAMPUAN_BACA_TULIS = [
  { value: "", label: "-" },
  { value: "b", label: "Baik" },
  { value: "kb", label: "Kurang Baik" },
  { value: "tm", label: "Tidak Mampu" },
];
export const LiteratureField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="literature">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field className={className}>
              <FieldLabel htmlFor={field.name}>Kemampuan Baca Tulis</FieldLabel>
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

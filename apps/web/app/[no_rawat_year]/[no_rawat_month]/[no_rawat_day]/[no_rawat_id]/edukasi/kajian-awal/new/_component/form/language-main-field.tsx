import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Select } from "@repo/ui/components/input/select";
const BAHASA = [
  { value: "", label: "-" },
  { value: "main", label: "Bahasa Indonesia" },
  { value: "local", label: "Bahasa Tradisional" },
  { value: "foreign", label: "Bahasa Asing" },
];
export const LanguageMainField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="language.main">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field className={className}>
              <FieldLabel htmlFor={field.name}>Bahasa Utama</FieldLabel>
              <Select
                id={field.name}
                name={field.name}
                onValueChange={(e) => {
                  field.handleChange(e ?? "");
                  if (e === "foreign" || e === "local") {
                    field.form.setFieldMeta("language.other", (e) => ({
                      ...e,
                      isTouched: true,
                    }));
                  }
                }}
                value={field.state.value}
                placeholder="-"
                variant="sm"
                aria-invalid={isInvalid}
                items={BAHASA}
              />

              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

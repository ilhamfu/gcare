import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";

export const LanguageOtherField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Subscribe selector={(e) => e.values.language.main}>
        {(state) => {
          return (
            <appForm.Field name="language.other">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field className={className}>
                    <FieldLabel htmlFor={field.name}>Bahasa Lainnya</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      onChange={(e) =>
                        field.handleChange(e.currentTarget.value)
                      }
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      disabled={state === "main" || state === ""}
                      aria-invalid={isInvalid}
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </appForm.Field>
          );
        }}
      </appForm.Subscribe>
    );
  },
});

import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";

export const OtherEducationField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Subscribe selector={(e) => e.values.education.value}>
        {(state) => {
          return (
            <appForm.Field name="education.other">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field className={className}>
                    <FieldLabel htmlFor={field.name}>
                      Pendidikan Lainnya
                    </FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      onChange={(e) =>
                        field.handleChange(e.currentTarget.value)
                      }
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      disabled={state !== "other"}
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

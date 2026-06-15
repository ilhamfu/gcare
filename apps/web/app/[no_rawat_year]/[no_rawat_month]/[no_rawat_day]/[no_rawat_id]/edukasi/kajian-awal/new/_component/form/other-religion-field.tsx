import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";

export const OtherReligionField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Subscribe selector={(state) => state.values.religion.value}>
        {(state) => {
          return (
            <appForm.Field name="religion.other">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field className={className}>
                    <FieldLabel>Lainnya</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      variant="sm"
                      onChange={(e) =>
                        field.handleChange(e.currentTarget.value)
                      }
                      disabled={state !== "other"}
                      value={field.state.value}
                      onBlur={field.handleBlur}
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

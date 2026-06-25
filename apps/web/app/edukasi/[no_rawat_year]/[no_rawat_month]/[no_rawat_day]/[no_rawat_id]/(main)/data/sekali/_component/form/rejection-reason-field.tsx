import { withForm } from "@/form";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";
import { singleEducationFormOptions } from "./base";

export const RejectionReasonField = withForm({
  ...singleEducationFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Subscribe selector={(state) => state.values.acceptance.accept}>
        {(isAccepted) => {
          return (
            <appForm.Field name="acceptance.reason">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field className={className}>
                    <FieldLabel htmlFor={field.name}>Alasan Menolak</FieldLabel>
                    <Input
                      type="text"
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onChange={(e) =>
                        field.handleChange(e.currentTarget.value)
                      }
                      onBlur={field.handleBlur}
                      disabled={isAccepted}
                    ></Input>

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

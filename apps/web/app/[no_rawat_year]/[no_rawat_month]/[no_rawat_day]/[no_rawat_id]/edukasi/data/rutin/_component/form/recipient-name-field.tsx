import { withForm } from "@/form";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";
import { regularEducationFormOption } from "./base";

export const RecipientNameField = withForm({
  ...regularEducationFormOption,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Subscribe selector={(state) => state.values.recipient.recipient}>
        {(state) => {
          return (
            <appForm.Field name="recipient.recipientName">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field className={className}>
                    <FieldLabel htmlFor={field.name}>
                      Nama Penerima Edukasi ( Selain Pasien )
                    </FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      aria-invalid={isInvalid}
                      disabled={state === "only-patient"}
                      onChange={(e) =>
                        field.handleChange(e.currentTarget.value)
                      }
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

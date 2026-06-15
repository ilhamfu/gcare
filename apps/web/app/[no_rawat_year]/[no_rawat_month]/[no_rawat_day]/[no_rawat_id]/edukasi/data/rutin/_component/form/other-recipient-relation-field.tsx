import { withForm } from "@/form";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";
import { regularEducationFormOption } from "./base";

export const OtherRecipientRelationField = withForm({
  ...regularEducationFormOption,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Subscribe selector={(state) => state.values.recipient.recipient}>
        {(state) => (
          <appForm.Field name="recipient.otherRecipientRelation">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field className={className}>
                  <FieldLabel htmlFor={field.name}>
                    Relasi Dengan Pasien
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    disabled={state !== "other"}
                    onBlur={field.handleBlur}
                    aria-invalid={isInvalid}
                    onChange={(e) => {
                      field.handleChange(e.currentTarget.value);
                    }}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </appForm.Field>
        )}
      </appForm.Subscribe>
    );
  },
});

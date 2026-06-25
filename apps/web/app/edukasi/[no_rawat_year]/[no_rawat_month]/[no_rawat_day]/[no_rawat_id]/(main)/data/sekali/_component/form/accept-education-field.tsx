import { withForm } from "@/form";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { CheckboxWithLabel } from "@repo/ui";
import { singleEducationFormOptions } from "./base";

export const AcceptEducationField = withForm({
  ...singleEducationFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="acceptance.accept">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel>Bersedia Menerima Edukasi</FieldLabel>
              <CheckboxWithLabel
                checked={field.state.value}
                onCheckedChange={(e) => {
                  field.handleChange(e);
                  if (e) field.form.setFieldValue("acceptance.reason", "");
                  if (!e)
                    field.form.setFieldMeta("acceptance.reason", (e) => ({
                      ...e,
                      isTouched: true,
                    }));
                }}
                onBlur={field.handleBlur}
                label="Bersedia"
                labelClassName="flex-1"
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

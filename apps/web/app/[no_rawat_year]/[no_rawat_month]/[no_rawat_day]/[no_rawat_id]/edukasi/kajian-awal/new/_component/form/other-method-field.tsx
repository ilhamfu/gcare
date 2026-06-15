import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";

export const OtherMethodField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Subscribe selector={(state) => state.values.method.value}>
        {(state) => (
          <appForm.Field name="method.other">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field className={className}>
                  <FieldLabel htmlFor={field.name}>
                    Metode Edukasi Lainnya
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    disabled={state !== "other"}
                    onChange={(e) => field.handleChange(e.currentTarget.value)}
                    onBlur={field.handleBlur}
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

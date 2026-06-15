import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";

export const BelieveValueField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="believe_value">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel>Nilai yang dianut</FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                variant="sm"
                onChange={(e) => field.handleChange(e.currentTarget.value)}
                value={field.state.value}
                onBlur={field.handleBlur}
                aria-invalid={isInvalid}
              />
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";

export const OtherChallageField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="challanges.other">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel>Hambatan Lain (Jika ada)</FieldLabel>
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

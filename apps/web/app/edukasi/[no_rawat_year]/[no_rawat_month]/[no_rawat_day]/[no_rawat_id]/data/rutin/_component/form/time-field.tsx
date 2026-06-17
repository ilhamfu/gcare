import { withForm } from "@/form";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";
import { ClockIcon } from "@repo/ui/components/icons";
import { regularEducationFormOption } from "./base";

export const TimeField = withForm({
  ...regularEducationFormOption,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="time">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel htmlFor={field.name}>Jam</FieldLabel>
              <Input
                type="time"
                id={field.name}
                name={field.name}
                icon={<ClockIcon />}
                variant="sm"
                onChange={(e) => field.handleChange(e.currentTarget.value)}
                value={field.state.value}
                onBlur={field.handleBlur}
                aria-invalid={isInvalid}
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

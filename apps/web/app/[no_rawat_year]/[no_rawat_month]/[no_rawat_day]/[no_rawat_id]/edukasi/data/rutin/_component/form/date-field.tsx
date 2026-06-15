import { withForm } from "@/form";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { CalendarIcon } from "@repo/ui/components/icons";
import { DateInput } from "@repo/ui/components/input/date/index";
import { regularEducationFormOption } from "./base";

export const DateField = withForm({
  ...regularEducationFormOption,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="date">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel htmlFor={field.name}>Tanggal</FieldLabel>
              <DateInput
                className="col-span-2"
                icon={<CalendarIcon />}
                variant="sm"
                aria-invalid={isInvalid}
                onValueChange={field.handleChange}
                onBlur={field.handleBlur}
                value={field.state.value}
              />
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

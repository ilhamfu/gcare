import { withForm } from "@/form";
import { educationTemplateFormOption } from "./base";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { Input } from "@repo/ui";

export const TemplateNameField = withForm({
  ...educationTemplateFormOption,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="name">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel>Nama Template</FieldLabel>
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

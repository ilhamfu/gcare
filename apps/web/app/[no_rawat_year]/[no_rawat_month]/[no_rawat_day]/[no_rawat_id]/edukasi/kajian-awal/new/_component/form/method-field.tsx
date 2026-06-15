import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { RadioboxWithLabel } from "@repo/ui";
import { RadioGroup } from "@repo/ui/components/input/radio";

export const MethodField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="method.value">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel>Metode Edukasi</FieldLabel>
              <RadioGroup
                onValueChange={(e) => {
                  field.handleChange(e);
                  if (e !== "other") {
                    field.form.setFieldValue("method.other", "");
                  } else {
                    field.form.setFieldMeta("method.other", (e) => ({
                      ...e,
                      isTouched: true,
                    }));
                  }
                }}
                onBlur={field.handleBlur}
                value={field.state.value}
                className="flex-1 flex gap-x-4 items-center"
              >
                <RadioboxWithLabel value="verbal" label="Verbal" />
                <RadioboxWithLabel value="written" label="Tertulis" />
                <RadioboxWithLabel value="demonstration" label="Demonstrasi" />
                <RadioboxWithLabel value="other" label="Lainnya" />
              </RadioGroup>
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

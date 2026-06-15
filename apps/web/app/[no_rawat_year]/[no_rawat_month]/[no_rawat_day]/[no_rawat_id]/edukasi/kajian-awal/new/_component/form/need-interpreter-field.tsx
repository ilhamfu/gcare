import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { RadioboxWithLabel } from "@repo/ui";
import { RadioGroup } from "@repo/ui/components/input/radio";

export const NeedInterpreterField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="need_interpreter">
        {(field) => (
          <Field className={className}>
            <FieldLabel htmlFor={field.name}>
              Gangguan Bahasa Isyarat
            </FieldLabel>
            <RadioGroup
              className="flex gap-x-4 items-center flex-1"
              value={field.state.value}
              onValueChange={(e) => {
                field.handleChange(e);
              }}
              onBlur={field.handleBlur}
            >
              <RadioboxWithLabel value={true} label="Ya" />
              <RadioboxWithLabel value={false} label="Tidak" />
            </RadioGroup>
          </Field>
        )}
      </appForm.Field>
    );
  },
});

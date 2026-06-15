import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { RadioboxWithLabel } from "@repo/ui";
import { RadioGroup } from "@repo/ui/components/input/radio";

export const LivingPlaceField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="living_place">
        {(field) => {
          return (
            <Field className={className}>
              <FieldLabel>Tinggal Bersama</FieldLabel>
              <RadioGroup
                onValueChange={(e) => {
                  field.handleChange(e);
                }}
                onBlur={field.handleBlur}
                value={field.state.value}
                className="flex-1 flex gap-x-4 items-center"
              >
                <RadioboxWithLabel value="self" label="Sendiri" />
                <RadioboxWithLabel value="parent" label="Orang Tua" />
                <RadioboxWithLabel value="child" label="Anak" />
                <RadioboxWithLabel value="spouse" label="Suami/Istri" />
              </RadioGroup>
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

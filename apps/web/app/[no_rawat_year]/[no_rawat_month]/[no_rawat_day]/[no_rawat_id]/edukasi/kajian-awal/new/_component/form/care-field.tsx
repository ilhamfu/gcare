import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { CheckboxWithLabel } from "@repo/ui";
import { CheckboxGroup } from "@repo/ui/components/input/checkbox";
const KEBUTUHAN = [
  { value: "medical-care", label: "Asuhan Medis" },
  { value: "nutrient-care", label: "Asuhan Gizi" },
  { value: "hand-hygiene", label: "Hand Hygiene" },
  { value: "nursing-care", label: "Asuhan Keperawatan" },
  { value: "registration", label: "Pendaftaran & Admisi" },
  { value: "spiritual", label: "Rohani" },
  { value: "treatment", label: "Pengobatan" },
  { value: "rehabilitation", label: "Rehabilitasi" },
  { value: "procedure", label: "Prosedur & perawatan" },
  { value: "pain-management", label: "Manajemen nyeri" },
  { value: "use-medical-equipment", label: "Penggunaan alat medis" },
];
export const CareField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="care.selected">
        {(field) => {
          return (
            <Field className={className}>
              <FieldLabel>Kebutuhan</FieldLabel>
              <CheckboxGroup
                value={field.state.value}
                onValueChange={(e) => field.handleChange(e)}
                className="grid grid-cols-2 gap-y-2"
              >
                {KEBUTUHAN.map((item) => (
                  <CheckboxWithLabel
                    key={item.value}
                    value={item.value}
                    label={item.label}
                  />
                ))}
              </CheckboxGroup>
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

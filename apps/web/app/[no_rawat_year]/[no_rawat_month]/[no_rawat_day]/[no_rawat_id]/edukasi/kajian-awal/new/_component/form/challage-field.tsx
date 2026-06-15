import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { CheckboxWithLabel, Input } from "@repo/ui";
import { CheckboxGroup } from "@repo/ui/components/input/checkbox";
const HAMBATAN = [
  { value: "hearing-impairment", label: "Gangguan pendengaran" },
  { value: "physical-impairment", label: "Gangguan fisik & kognitif" },
  { value: "alcoholic", label: "Alkoholik" },
  { value: "fear", label: "Takut" },
  { value: "vision-impairment", label: "Gangguan penglihatan" },
  { value: "bad-motivation", label: "Motivasi kurang/ buruk" },
  { value: "active-smoker", label: "Perokok Aktif" },
  { value: "not-interested", label: "Tidak tertarik" },
  { value: "speach-impairment", label: "Gangguan bicara" },
  { value: "memory-loss", label: "Memori hilang" },
  { value: "passive-somker", label: "Perokok Pasif" },
  { value: "uneasy", label: "Tidak nyaman (misal: nyeri)" },
  { value: "emotional-impairment", label: "Gangguan emosi" },
  { value: "weak-physically", label: "Fisik lemah" },
  { value: "language", label: "Bahasa" },
];
export const ChallageField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="challanges.selected">
        {(field) => {
          return (
            <Field className={className}>
              <FieldLabel>Hambatan</FieldLabel>
              <CheckboxGroup
                value={field.state.value}
                onValueChange={(e) => field.handleChange(e)}
                className="grid grid-cols-2 gap-y-2"
              >
                {HAMBATAN.map((item) => (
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

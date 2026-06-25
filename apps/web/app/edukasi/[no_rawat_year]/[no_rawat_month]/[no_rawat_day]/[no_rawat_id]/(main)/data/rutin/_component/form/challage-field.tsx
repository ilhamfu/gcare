import { withForm } from "@/form";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { CheckboxModal } from "@repo/ui/components/input/checkbox-modal";
import { regularEducationFormOption } from "./base";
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
  ...regularEducationFormOption,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="challenges">
        {(field) => {
          return (
            <Field className={className}>
              <FieldLabel>Hambatan</FieldLabel>
              <CheckboxModal
                value={field.state.value}
                items={HAMBATAN}
                title="Pilih Hambatan selama Edukasi"
                emptyText="Tidak ada hambatan"
                valueText={(count) => `Ada ${count} hambatan`}
                onValueChange={(e) => {
                  if (typeof e === "function") field.handleChange(e);
                }}
              />
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

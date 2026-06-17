import { withForm } from "@/form";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { educationTemplateFormOption } from "./base";
import { SelectableModal } from "@repo/ui/components/input/selectable-modal";

const EDUCATION_TOPIC_ITEMS = [
  { value: "medic_care", label: "Asuhan Medis" },
  { value: "nursing_care", label: "Asuhan Keperawatan" },
  { value: "treatment", label: "Pengobatan" },
  { value: "pain_management", label: "Manajemen Nyeri" },
  { value: "nutrition", label: "Asuhan Gizi" },
  { value: "registration", label: "Pendaftaran & Admisi" },
  { value: "rehabilitation", label: "Rehabilitasi" },
  { value: "medical_equipment_usage", label: "Pengguanaan Alat Medis" },
  { value: "hand_hygyne", label: "Hand Hygyne" },
  { value: "spirtial", label: "Rohani" },
  { value: "procedure", label: "Prosedur & Perawatan" },
];
export const TopicField = withForm({
  ...educationTemplateFormOption,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="topic">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel htmlFor={field.name}>Topik Edukasi</FieldLabel>
              <SelectableModal
                items={EDUCATION_TOPIC_ITEMS}
                placeholder="Pilih Topik Edukasi"
                variant="sm"
                value={field.state.value}
                onValueChange={({ value, other }) => {
                  field.handleChange({ value, other });
                }}
              ></SelectableModal>
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

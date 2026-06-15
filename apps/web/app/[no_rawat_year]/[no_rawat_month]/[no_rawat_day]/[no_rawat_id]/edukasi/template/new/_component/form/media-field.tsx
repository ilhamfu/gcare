import { withForm } from "@/form";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { educationTemplateFormOption } from "./base";
import { SelectableModal } from "@repo/ui/components/input/selectable-modal";

const METODE_EDUKASI = [
  { value: "none", label: "Tidak Ada" },
  { value: "leaflet", label: "Leaflet" },
  { value: "flip-sheet", label: "Lembar Balik" },
  { value: "audio-visual", label: "Audio/Visual" },
];
export const MediaField = withForm({
  ...educationTemplateFormOption,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="media">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel htmlFor={field.name}>Media Edukasi</FieldLabel>
              <SelectableModal
                items={METODE_EDUKASI}
                placeholder="Pilih Media"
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

import { withForm } from "@/form";
import { initialStudyFormOptions } from "../";
import { Field, FieldLabel, FieldError } from "@repo/ui/components/fieldset";
import { Select } from "@repo/ui/components/input/select";

const AGAMA = [
  { value: "", label: "-" },
  { value: "islam", label: "Islam" },
  { value: "christian", label: "Kristen" },
  { value: "catholic", label: "Katolik" },
  { value: "hindu", label: "Hindu" },
  { value: "budha", label: "Budha" },
  { value: "konghucu", label: "Konghucu" },
  { value: "other", label: "Lainnya" },
];
export const ReligionField = withForm({
  ...initialStudyFormOptions,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="religion.value">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel>Agama Yang Dianut</FieldLabel>
              <Select
                name={field.name}
                id={field.name}
                onValueChange={(e) => {
                  field.handleChange(e ?? "");
                  if (e !== "other") {
                    field.form.setFieldValue("religion.other", "");
                  } else {
                    field.form.setFieldMeta("religion.other", (e) => ({
                      ...e,
                      isDirty: true,
                    }));
                  }
                }}
                value={field.state.value}
                placeholder="-"
                variant="sm"
                items={AGAMA}
              />

              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

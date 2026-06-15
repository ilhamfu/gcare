import { withForm } from "@/form";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import {
  Radiobox,
  RadioboxWithLabel,
  RadioGroup,
} from "@repo/ui/components/input/radio";
import { regularEducationFormOption } from "./base";

export const RecipientField = withForm({
  ...regularEducationFormOption,
  props: {
    className: undefined,
  } as {
    className?: string;
  },
  render: ({ form: appForm, className }) => {
    return (
      <appForm.Field name="recipient.recipient">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className={className}>
              <FieldLabel htmlFor={field.name}>
                Penerima Edukasi Lain
              </FieldLabel>
              <RadioGroup
                className="flex gap-x-4 items-center flex-1"
                value={field.state.value}
                onValueChange={(e) => {
                  field.handleChange(e);

                  switch (e) {
                    case "other":
                      field.form.setFieldMeta(
                        "recipient.otherRecipientRelation",
                        (e) => ({ ...e, isDirty: true }),
                      );
                      field.form.setFieldMeta(
                        "recipient.recipientName",
                        (e) => ({ ...e, isDirty: true }),
                      );
                      break;
                    case "only-patient":
                      field.form.setFieldValue("recipient.recipientName", "");
                    default:
                      field.form.setFieldValue(
                        "recipient.otherRecipientRelation",
                        "",
                      );
                      field.form.setFieldMeta(
                        "recipient.recipientName",
                        (e) => ({ ...e, isDirty: true }),
                      );
                  }
                }}
                onBlur={field.handleBlur}
              >
                <RadioboxWithLabel
                  value="only-patient"
                  labelClassName="flex-1"
                  label="Hanya Pasien"
                />
                <RadioboxWithLabel
                  value="parent"
                  labelClassName="flex-1"
                  label="Orang Tua"
                />
                <RadioboxWithLabel
                  value="child"
                  labelClassName="flex-1"
                  label="Anak"
                />
                <RadioboxWithLabel
                  value="spouse"
                  labelClassName="flex-1"
                  label="Suami/Istri"
                />
                <Radiobox value="other" />
              </RadioGroup>

              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
    );
  },
});

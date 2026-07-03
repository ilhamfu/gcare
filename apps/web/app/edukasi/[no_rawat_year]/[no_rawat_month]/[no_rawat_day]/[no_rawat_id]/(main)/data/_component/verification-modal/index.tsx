"use client";
import { PreVerificationSchema } from "@/schema/pre-verification";
import { useAppForm } from "@/form";
import { Button, Input } from "@repo/ui";
import { Dialog } from "@repo/ui/components/dialog";
import { Field, FieldError, FieldLabel } from "@repo/ui/components/fieldset";
import { Select } from "@repo/ui/components/input/select";
import { EducationItemType } from "../../_util/type";
import { useRegPeriksa } from "../../../../layout.client";
import { setPreVerfication } from "@/dal/set-pre-verification";
import { RedirectableError } from "@/dal/error";
import { useRouter } from "next/navigation";

const SIGNER_RELATIONS = [
  { value: "only-patient", label: "Pasien" },
  { value: "parent", label: "Orang Tua" },
  { value: "child", label: "Anak" },
  { value: "spouse", label: "Suami/Istri" },
  { value: "other", label: "Lainnya" },
];
const SIGNATURE_TYPE = [
  { value: "camera", label: "Kamera" },
  { value: "signature", label: "Tanda Tangan" },
];

export type VerifyDialogPayload = Pick<
  EducationItemType,
  | "id"
  | "recipient_other_recipient"
  | "recipient_recipient"
  | "recipient_recipient_name"
>;
export default function VerificationModal({
  handle,
}: {
  handle: Dialog.Handle<VerifyDialogPayload>;
}) {
  return (
    <Dialog.Root handle={handle}>
      {({ payload }) => {
        return (
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-20 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:opacity-50 supports-[-webkit-touch-callout:none]:absolute" />
            <Dialog.Popup className="fixed flex top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-32 flex-col gap-4 p-4 rounded-lg bg-white border border-white shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 ">
              <div className="flex justify-between items-center">
                <Dialog.Title className="text-base font-bold text-tertiary-default">
                  Verifikasi Edukasi
                </Dialog.Title>
                <Dialog.Close
                  render={
                    <Button
                      size="sm"
                      variant="text"
                      className="text-alert-negative"
                    />
                  }
                >
                  Batal
                </Dialog.Close>
              </div>
              <VerificationModalForm defaultPayload={payload} />
            </Dialog.Popup>
          </Dialog.Portal>
        );
      }}
    </Dialog.Root>
  );
}

function VerificationModalForm({
  defaultPayload,
}: {
  defaultPayload?: VerifyDialogPayload;
}) {
  const router = useRouter();
  const regPeriksa = useRegPeriksa();
  const appForm = useAppForm({
    validators: {
      onChange: PreVerificationSchema,
      onSubmit: PreVerificationSchema,
    },
    defaultValues: defaultPayload
      ? {
          verificationType: "camera",
          signerRelation: defaultPayload.recipient_recipient,
          signerName:
            defaultPayload.recipient_recipient === "only-patient"
              ? regPeriksa.nm_pasien || ""
              : (defaultPayload.recipient_recipient_name ?? ""),
          otherSignerRelation: defaultPayload.recipient_other_recipient ?? "",
        }
      : {
          verificationType: "camera",
          signerRelation: "only-patient",
          signerName: "",
          otherSignerRelation: "",
        },
    onSubmit: async ({ value }) => {
      const parsed = PreVerificationSchema.parse(value);
      try {
        const result = await setPreVerfication(
          regPeriksa.no_rawat,
          parsed,
          defaultPayload ? [defaultPayload.id] : [],
        );
        if (result.success)
          router.push(`/edukasi/${regPeriksa.no_rawat}/data/verifikasi`);
      } catch (e) {
        if (e instanceof RedirectableError) {
          return router.push(e.redirect_to);
        }
      }
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();

        appForm.handleSubmit();
      }}
      className="grid grid-cols-12  gap-x-2 gap-y-2"
    >
      <appForm.Field name="signerRelation">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field className="col-span-4 w-48">
              <FieldLabel htmlFor={field.name}>Penandatangan</FieldLabel>
              <Select
                id={field.name}
                name={field.name}
                onValueChange={(e) => {
                  field.handleChange(e ?? "");
                  if (e === "only-patient") {
                    field.form.setFieldValue(
                      "signerName",
                      regPeriksa.nm_pasien || "",
                    );
                  } else if (e !== "other") {
                    field.form.setFieldValue("otherSignerRelation", "");
                  } else {
                    field.form.setFieldMeta("otherSignerRelation", (e) => ({
                      ...e,
                      isTouched: true,
                    }));
                  }
                }}
                value={field.state.value}
                placeholder="-"
                variant="sm"
                aria-invalid={isInvalid}
                items={SIGNER_RELATIONS}
              />

              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>

      <appForm.Subscribe selector={(state) => state.values.signerRelation}>
        {(state) => (
          <appForm.Field name="otherSignerRelation">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field className="col-span-8">
                  <FieldLabel htmlFor={field.name}>Penerima Lain</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    disabled={state !== "other"}
                    onBlur={field.handleBlur}
                    aria-invalid={isInvalid}
                    onChange={(e) => {
                      field.handleChange(e.currentTarget.value);
                    }}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </appForm.Field>
        )}
      </appForm.Subscribe>
      <appForm.Subscribe selector={(state) => state.values.signerRelation}>
        {(state) => {
          return (
            <appForm.Field name="signerName">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field className="col-span-full">
                    <FieldLabel htmlFor={field.name}>
                      Nama Penandatangan
                    </FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      aria-invalid={isInvalid}
                      disabled={state === "only-patient"}
                      onChange={(e) =>
                        field.handleChange(e.currentTarget.value)
                      }
                    />

                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </appForm.Field>
          );
        }}
      </appForm.Subscribe>
      <appForm.Field name="verificationType">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field className="col-span-full">
              <FieldLabel htmlFor={field.name}>Metode Tanda Tangan</FieldLabel>
              <Select
                id={field.name}
                name={field.name}
                onValueChange={(e) => {
                  field.handleChange(e ?? "");
                }}
                value={field.state.value}
                placeholder="-"
                variant="sm"
                aria-invalid={isInvalid}
                items={SIGNATURE_TYPE}
              />

              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </appForm.Field>
      <appForm.Subscribe
        selector={(state) => state.canSubmit && !state.isSubmitting}
      >
        {(canSubmit) => {
          return (
            <Button
              type="submit"
              className="col-span-full"
              size="sm"
              disabled={!canSubmit}
              variant="primary"
            >
              Verifikasi
            </Button>
          );
        }}
      </appForm.Subscribe>
    </form>
  );
}

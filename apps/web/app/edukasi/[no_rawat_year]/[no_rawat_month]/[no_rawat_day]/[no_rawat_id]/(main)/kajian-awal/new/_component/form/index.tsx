"use client";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { SectionHeading } from "@repo/ui/components/section-heading";
import { InitialStudyFormSchema } from "@/schema/initial-study";
import { Button } from "@repo/ui";
import { PlaceholderField } from "@repo/ui/components/placehoder-field";
import { SessionValue } from "@/auth";
import { useAppForm } from "@/form";
import { DateField } from "./date-field";
import { TimeField } from "./time-field";
import { AcceptEducationField } from "./accept-education-field";
import { RejectionReasonField } from "./rejection-reason-field";
import { RecipientField } from "./recipient-field";
import { OtherRecipientRelationField } from "./other-recipient-relation-field";
import { RecipientNameField } from "./recipient-name-field";
import { MethodField } from "./method-field";
import { OtherMethodField } from "./other-method-field";
import { EducationField } from "./education-field";
import { OtherEducationField } from "./other-education-field";
import { LiteratureField } from "./literature-field";
import { LanguageMainField } from "./language-main-field";
import { LanguageOtherField } from "./language-other-field";
import { NeedTranslatorField } from "./need-translator-field";
import { NeedInterpreterField } from "./need-interpreter-field";
import { LivingPlaceField } from "./living-place-field";
import { ReligionField } from "./religion";
import { OtherReligionField } from "./other-religion-field";
import { BelieveValueField } from "./believe-value-field";
import { ChallageField } from "./challage-field";
import { OtherChallageField } from "./other-challage-field";
import { CareField } from "./care-field";
import { OtherCareField } from "./other-care-field";
import { initialStudyFormOptions } from "../";
import { useConfirmDialog } from "@repo/ui/components/global/confirmation-dialog";
import { createInitialStudyCase } from "@/dal/create-initial-study";
import { useRegPeriksa } from "../../../../../layout.client";
import { useRouter } from "next/navigation";
import PatientInfoRow from "../../../../../_component/patient-info-row";
import { ClockIcon } from "@repo/ui/components/icons";
import dayjs from "dayjs";

export default function InitialStudyForm({
  user,
}: {
  user: NonNullable<SessionValue["user"]>;
}) {
  const confirmDialog = useConfirmDialog();
  const regPeriksa = useRegPeriksa();
  const router = useRouter();

  const appForm = useAppForm({
    ...initialStudyFormOptions,
    onSubmit: async ({ value, formApi }) => {
      const parsed = InitialStudyFormSchema.parse(value);

      const result = await confirmDialog.confirm({
        title: "Simpan Kajian Awal",
      });
      if (!result) return;

      await createInitialStudyCase(regPeriksa.no_rawat, parsed);
      router.replace(`/edukasi/${regPeriksa.no_rawat}/kajian-awal`);
      formApi.reset();
    },
  });

  return (
    <>
      <form
        id={appForm.formId}
        onSubmit={async (e) => {
          e.preventDefault();
          e.stopPropagation();
          await appForm.handleSubmit();
        }}
        className="px-8 grid grid-cols-12 gap-x-2 gap-y-4 overflow-y-auto flex-1"
      >
        <div className="col-span-full grid gap-x-2 grid-cols-[repeat(4,min-content)]">
          <DateField
            form={appForm}
            className="col-start-1 row-span-3 grid grid-rows-subgrid w-48"
          />
          <TimeField
            form={appForm}
            className="col-start-2 row-span-3 grid grid-rows-subgrid w-36"
          />
          <Button
            size="sm"
            className="col-start-3 row-start-2 row-end-3 "
            icon={<ClockIcon />}
            variant="tertiary"
            onClick={() => {
              appForm.setFieldValue("time", dayjs().format("HH:mm"));
            }}
          />
          <Field className="row-span-3 grid grid-rows-subgrid w-72">
            <FieldLabel>Petugas Pemberi Edukasi</FieldLabel>
            <div className="flex gap-2">
              <PlaceholderField className="w-24">
                {user.khanza_employee_id}
              </PlaceholderField>
              <PlaceholderField className="flex-1">
                {user.name}
              </PlaceholderField>
            </div>
          </Field>
        </div>
        <SectionHeading className="col-span-full">
          Kesediaan Menerima Edukasi
        </SectionHeading>
        <div className="col-span-full grid gap-x-16 grid-cols-[auto_1fr]">
          <AcceptEducationField
            form={appForm}
            className="row-span-3 grid grid-rows-subgrid"
          />
          <RejectionReasonField
            form={appForm}
            className="w-xl row-span-3 grid grid-rows-subgrid"
          />
        </div>
        <div className="col-span-full grid grid-cols-[min-content_auto_auto] gap-x-4">
          <RecipientField
            form={appForm}
            className="grid grid-rows-subgrid row-span-3"
          />
          <OtherRecipientRelationField
            form={appForm}
            className="grid grid-rows-subgrid row-span-3"
          />
          <RecipientNameField
            className="grid grid-rows-subgrid row-span-3"
            form={appForm}
          />
        </div>
        <div className="col-span-full grid grid-cols-[min-content_auto] gap-x-4">
          <MethodField
            form={appForm}
            className="grid grid-rows-subgrid row-span-3"
          />
          <OtherMethodField
            form={appForm}
            className="grid grid-rows-subgrid row-span-3"
          />
        </div>
        <div className="col-span-full h-px bg-gray-300" />
        <SectionHeading className="col-span-full">
          Tingkat Pendidikan
        </SectionHeading>
        <EducationField form={appForm} className="col-span-3 xl:col-span-2" />
        <OtherEducationField
          form={appForm}
          className="col-span-3 xl:col-span-2"
        />

        <LiteratureField className="col-span-3 xl:col-span-2" form={appForm} />
        <SectionHeading className="col-span-12">
          Kemampuan Bahasa
        </SectionHeading>
        <div className="col-[1/span_6] xl:col-span-[1/span_4] grid grid-cols-subgrid">
          <LanguageMainField
            form={appForm}
            className="col-span-3 xl:col-span-2"
          />
          <LanguageOtherField
            form={appForm}
            className="col-span-3 xl:col-span-2"
          />
        </div>
        <div className="col-span-full flex  gap-x-4">
          <NeedTranslatorField form={appForm} />
          <NeedInterpreterField form={appForm} />
        </div>
        <SectionHeading className="col-span-full">
          Tempat Tinggal
        </SectionHeading>
        <LivingPlaceField form={appForm} />
        <SectionHeading className="col-span-full">
          Nilai-Nilai dan Kepercayaan Pasien
        </SectionHeading>
        <div className="col-span-full grid grid-cols-subgrid">
          <ReligionField form={appForm} className="col-span-2" />
          <OtherReligionField form={appForm} className="col-span-2" />
        </div>
        <BelieveValueField form={appForm} className="col-[1/span_8]" />
        <SectionHeading className="col-span-full">
          Hambatan dan Kebutuhan Edukasi
        </SectionHeading>
        <ChallageField form={appForm} className="col-[1/span_8]" />
        <OtherChallageField form={appForm} className="col-[1/span_8]" />
        <CareField form={appForm} className="col-[1/span_8]" />
        <OtherCareField form={appForm} className="col-[1/span_8]" />
      </form>

      <div className="px-8 py-2">
        <Button form={appForm.formId} type="submit" size="sm">
          Simpan
        </Button>
      </div>
    </>
  );
}

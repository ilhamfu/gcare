"use client";
import { useAppForm } from "@/form";
import { DateField } from "./date-field";
import { TimeField } from "./time-field";
import { Field, FieldLabel } from "@repo/ui/components/fieldset";
import { PlaceholderField } from "@repo/ui/components/placehoder-field";
import { SectionHeading } from "@repo/ui/components/section-heading";
import { AcceptEducationField } from "./accept-education-field";
import { RejectionReasonField } from "./rejection-reason-field";
import { RecipientField } from "./recipient-field";
import { OtherRecipientRelationField } from "./other-recipient-relation-field";
import { RecipientNameField } from "./recipient-name-field";
import { SessionValue } from "@/auth";
import { regularEducationFormOption } from "./base";
import { ChallageField } from "./challage-field";
import { EvaluationField } from "./evaluation-field";
import { Button } from "@repo/ui";
import { useConfirmDialog } from "@repo/ui/components/global/confirmation-dialog";
import { useRegPeriksa } from "../../../../../layout.client";

import PickTemplateDialog from "../pick-template-dialog";
import { RegularEducationSchema } from "@/schema/regular-education";
import { createEducationWithTemplate } from "@/dal/create-education-with-template";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { RedirectableError } from "@/dal/error";
import { ClockIcon } from "@repo/ui/components/icons";
import dayjs from "dayjs";
import { Template } from "../../../_util/type";

export default function RegularEducationForm({
  user,
  templates,
}: {
  user: NonNullable<SessionValue["user"]>;
  templates: Promise<Template[]>;
}) {
  const confirmDialog = useConfirmDialog();
  const regPeriksa = useRegPeriksa();
  const router = useRouter();

  const appForm = useAppForm({
    ...regularEducationFormOption,
    onSubmitMeta: {
      template_ids: [] as string[],
    },
    onSubmit: async ({ value, meta, formApi }) => {
      if (meta.template_ids.length === 0) return;
      const parsed = RegularEducationSchema.parse(value);

      const result = await confirmDialog.confirm({
        title: "Simpan data edukasi",
      });
      if (!result) return;

      try {
        const { success } = await createEducationWithTemplate(
          regPeriksa.no_rawat,
          parsed,
          meta.template_ids,
        );
        if (success) router.replace(`/edukasi/${regPeriksa.no_rawat}/data`);
      } catch (e) {
        if (e instanceof RedirectableError) {
          return router.push(e.redirect_to);
        }
      } finally {
        formApi.reset();
      }
    },
  });

  const [selectedTemplate, setSelectedTemplate] = useState(
    () => new Set<string>(),
  );

  return (
    <>
      <form
        id={appForm.formId}
        onSubmit={async (e) => {
          e.preventDefault();
          e.stopPropagation();
          await appForm.handleSubmit({
            template_ids: [...selectedTemplate.values()],
          });
        }}
        className="grid grid-cols-12 gap-x-2 content-start gap-y-4 overflow-y-auto flex-1 px-8"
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
            className="col-start-3 row-start-2 row-end-3"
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
        <SectionHeading className="col-span-full">
          Topik & Detail Edukasi
        </SectionHeading>
        <PickTemplateDialog
          selectedTemplate={[selectedTemplate, setSelectedTemplate]}
          templates={templates}
        />
        <div className="col-span-full grid gap-x-4 grid-cols-2">
          <ChallageField
            className="grid grid-rows-subgrid row-span-3 "
            form={appForm}
          />
          <EvaluationField
            className="grid grid-rows-subgrid row-span-3 "
            form={appForm}
          />
        </div>
      </form>
      <div className="px-8 py-2 flex gap-x-2 justify-end">
        <Button form={appForm.formId} type="submit" size="sm">
          Simpan Edukasi
        </Button>
      </div>
    </>
  );
}

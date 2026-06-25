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
import { singleEducationFormOptions } from "./base";
import { TopicField } from "./topic-field";
import { MethodField } from "./method-field";
import { MediaField } from "./media-field";
import { MediaCodeField } from "./media-code-field";
import { DetailField } from "./detail-field";
import { ChallageField } from "./challage-field";
import { EvaluationField } from "./evaluation-field";
import { Button } from "@repo/ui";
import { SingleEducationFormSchema } from "@/schema/single-education";
import { useConfirmDialog } from "@repo/ui/components/global/confirmation-dialog";
import { createEducation } from "@/dal/create-education";
import { RedirectableError } from "@/dal/error";
import { useRouter } from "next/navigation";
import TemplateModal from "../template-modal";
import {
  getEducationTemplateById,
  getEducationTemplatesForEncounterCode,
} from "@/dal/get-education-template-for-encounter-code";
import { useRegPeriksa } from "../../../../../layout.client";
import { ClockIcon } from "@repo/ui/components/icons";
import dayjs from "dayjs";
import { useCallback } from "react";
import { Template } from "../../../_util/type";

export default function SingleEducationForm({
  user,
  withTemplate,
  templates,
}: {
  user: NonNullable<SessionValue["user"]>;
  withTemplate?: Awaited<ReturnType<typeof getEducationTemplateById>> | null;
  templates: ReturnType<typeof getEducationTemplatesForEncounterCode>;
}) {
  const confirmDialog = useConfirmDialog();
  const regPeriksa = useRegPeriksa();

  const router = useRouter();

  const appForm = useAppForm({
    ...singleEducationFormOptions,
    defaultValues: {
      ...singleEducationFormOptions.defaultValues,
      ...(withTemplate
        ? {
            method: {
              value: withTemplate.method_value,
              other: withTemplate.method_other ?? "",
            },
            media: {
              value: withTemplate.media_value,
              other: withTemplate.media_other ?? "",
            },
            media_code: withTemplate.media_code ?? "",
            detail: withTemplate.detail ?? "",

            topic: {
              value: withTemplate.topic_value,
              other: withTemplate.topic_other ?? "",
            },
          }
        : {}),
    },
    onSubmit: async ({ value, formApi }) => {
      const parsed = SingleEducationFormSchema.parse(value);

      const result = await confirmDialog.confirm({
        title: "Simpan data edukasi",
      });
      if (!result) return;

      try {
        const result = await createEducation(regPeriksa.no_rawat, parsed);
        return router.replace(
          `/edukasi/${regPeriksa.no_rawat}/data/${result.createdId}`,
        );
      } catch (e) {
        if (e instanceof RedirectableError) {
          return router.push(e.redirect_to);
        }
        throw e;
      } finally {
        formApi.reset();
      }
    },
  });
  const handleSelectTemplate = useCallback((template: Template) => {
    appForm.setFieldValue("method", {
      value: template.method_value,
      other: template.method_other ?? "",
    });
    appForm.setFieldValue("media", {
      value: template.media_value,
      other: template.media_other ?? "",
    });
    appForm.setFieldValue("media_code", template.media_code ?? "");
    appForm.setFieldValue("detail", template.detail ?? "");

    appForm.setFieldValue("topic", {
      value: template.topic_value,
      other: template.topic_other ?? "",
    });
  }, []);

  return (
    <>
      <form
        method="POST"
        id={appForm.formId}
        onSubmit={async (e) => {
          e.preventDefault();
          e.stopPropagation();
          await appForm.handleSubmit();
        }}
        className="grid grid-cols-12 gap-x-2 px-8 content-start gap-y-4 overflow-y-auto flex-1"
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
        <SectionHeading className="col-span-full">
          Topik & Detail Edukasi
        </SectionHeading>
        <div className="col-span-full grid gap-x-2 grid-cols-[1fr_auto]">
          <TopicField
            className="grid grid-rows-subgrid row-span-3 "
            form={appForm}
          />
          <TemplateModal
            onSelect={handleSelectTemplate}
            templates={templates}
            className="col-start-2 row-start-2 row-end-2"
          />
        </div>
        <div className="col-span-full grid grid-cols-3 gap-x-4">
          <MethodField
            className="grid grid-rows-subgrid row-span-3 "
            form={appForm}
          />
          <MediaField
            className="grid grid-rows-subgrid row-span-3 "
            form={appForm}
          />
          <MediaCodeField
            className="grid grid-rows-subgrid row-span-3 "
            form={appForm}
          />
        </div>
        <div className="col-span-full grid gap-x-4">
          <DetailField
            className="grid grid-rows-subgrid row-span-3 "
            form={appForm}
          />
        </div>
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
      <div className="py-2 px-8 flex gap-x-2 justify-end">
        <Button form={appForm.formId} type="submit" size="sm">
          Simpan Edukasi
        </Button>
      </div>
    </>
  );
}

"use client";
import { useAppForm } from "@/form";
import { SectionHeading } from "@repo/ui/components/section-heading";
import { educationTemplateFormOption } from "./base";
import { TopicField } from "./topic-field";
import { MethodField } from "./method-field";
import { MediaField } from "./media-field";
import { MediaCodeField } from "./media-code-field";
import { DetailField } from "./detail-field";
import { Button } from "@repo/ui";
import { useConfirmDialog } from "@repo/ui/components/global/confirmation-dialog";
import { useRegPeriksa } from "../../../../../layout.client";
import { TemplateNameField } from "./template-name-field";
import { EducationTemplateSchema } from "@/schema/education-template";
import { createEducationTemplate } from "@/dal/create-education-template";
import { useRouter } from "next/navigation";

export default function EducationTemplateForm() {
  const confirmDialog = useConfirmDialog();
  const regPeriksa = useRegPeriksa();
  const router = useRouter();
  const appForm = useAppForm({
    ...educationTemplateFormOption,
    onSubmit: async ({ value }) => {
      const parsed = EducationTemplateSchema.parse(value);

      const result = await confirmDialog.confirm({
        title: "Simpan template edukasi",
        description: `Anda yakin akan menyimpan template edukasi dengan nama template '${parsed.name}'?`,
      });
      if (!result) return;

      await createEducationTemplate(regPeriksa.no_rawat, parsed);
      router.replace(`/edukasi/${regPeriksa.no_rawat}/template`);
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
        className="grid grid-cols-12 gap-x-2 content-start gap-y-4 overflow-y-auto flex-1 px-8"
      >
        <SectionHeading className="col-span-full">
          Topik & Detail Edukasi
        </SectionHeading>
        <div className="col-span-full grid gap-x-4">
          <TemplateNameField
            className="grid grid-rows-subgrid row-span-3 "
            form={appForm}
          />
        </div>
        <div className="col-span-full grid gap-x-4">
          <TopicField
            className="grid grid-rows-subgrid row-span-3 "
            form={appForm}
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
      </form>
      <div className="px-8 py-2 flex gap-x-2 justify-end">
        <Button form={appForm.formId} type="submit" size="sm">
          Simpan Template
        </Button>
      </div>
    </>
  );
}

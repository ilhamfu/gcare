"use client";

import { getEducationTemplatesForEncounterCode } from "@/dal/get-education-template-for-encounter-code";
import { CheckboxGroup } from "@repo/ui/components/input/checkbox";
import TemplateItem from "./_component/template-item";
import { TemplateIcon, TrashIcon } from "@repo/ui/components/icons";
import { Button, ButtonLink } from "@repo/ui";
import { useCallback, useState } from "react";
import { useConfirmDialog } from "@repo/ui/components/global/confirmation-dialog";
import { deleteManyEducationTemplate } from "@/dal/delete-many-education-template";
import { useRouter } from "next/navigation";

export default function TemplateClientPage({
  encounterCode,
  templates,
}: {
  encounterCode: string;
  templates: Awaited<ReturnType<typeof getEducationTemplatesForEncounterCode>>;
}) {
  const confirmDialog = useConfirmDialog();
  const [ids, setIds] = useState<string[]>([]);
  const router = useRouter();

  const deleteTemplates = useCallback(async () => {
    if (ids.length === 0) return;
    const result = await confirmDialog.confirm({
      title: `Hapus ${ids.length} Template Edukasi`,
      description: `Anda yakin ingin menghapus tempalte edukasi ?`,
    });
    if (!result) return;
    if ((await deleteManyEducationTemplate(ids)).success) {
      router.refresh();
      setIds([]);
    }
  }, [ids, confirmDialog, router]);

  return (
    <>
      <CheckboxGroup
        onValueChange={setIds}
        value={ids}
        className="flex-1 overflow-y-auto scroll-py-32 flex flex-col gap-y-2"
      >
        {templates.length === 0 && (
          <div className="text-grey-400 self-center">
            Belum terdapat template edukasi
          </div>
        )}
        {templates.map((item) => (
          <TemplateItem template={item} key={item.id} />
        ))}
      </CheckboxGroup>
      <div className="grid grid-cols-12 gap-x-2 mt-2">
        <Button
          className="col-span-2"
          size="sm"
          variant="outline-danger"
          icon={<TrashIcon />}
          disabled={ids.length === 0}
          onClick={deleteTemplates}
        >
          Hapus
        </Button>
        <ButtonLink
          href={`/edukasi/${encounterCode}/template/new`}
          className="col-span-10"
          size="sm"
          icon={<TemplateIcon />}
        >
          Tambah Template Edukasi
        </ButtonLink>
      </div>
    </>
  );
}

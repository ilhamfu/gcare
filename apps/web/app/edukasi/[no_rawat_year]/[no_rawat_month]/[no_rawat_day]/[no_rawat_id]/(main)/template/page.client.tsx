"use client";

import { getEducationTemplatesForEncounterCode } from "@/dal/get-education-template-for-encounter-code";
import { CheckboxGroup } from "@repo/ui/components/input/checkbox";
import TemplateItem from "./_component/template-item";
import { SearchIcon, TemplateIcon, TrashIcon } from "@repo/ui/components/icons";
import { Button, ButtonLink, Input } from "@repo/ui";
import { useCallback, useMemo, useState } from "react";
import { useConfirmDialog } from "@repo/ui/components/global/confirmation-dialog";
import { deleteManyEducationTemplate } from "@/dal/delete-many-education-template";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";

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

  const [search, setSearch] = useState("");
  const fuse = useMemo(() => {
    return new Fuse(templates, {
      keys: ["name"],
      threshold: 0.6,
    });
  }, [templates]);

  const results = search
    ? fuse.search(search).map(({ item }) => item)
    : templates;

  return (
    <>
      <div className="mb-2 px-8 flex gap-x-2">
        <Input
          value={search}
          className="flex-1"
          onChange={(e) => setSearch(e.currentTarget.value)}
          icon={<SearchIcon />}
          placeholder="Cari template"
        />

        <Button
          onClick={() => setIds([])}
          disabled={ids.length === 0}
          variant="outline-danger"
          size="sm"
        >
          Bersihkan Pilihan
        </Button>
      </div>

      <CheckboxGroup
        onValueChange={setIds}
        value={ids}
        className="px-8 flex-1 overflow-y-auto scroll-py-32 flex flex-col gap-y-2"
      >
        {templates.length === 0 && (
          <div className="text-grey-400 self-center">
            Belum terdapat template edukasi
          </div>
        )}
        {results.map((item) => (
          <TemplateItem template={item} key={item.id} />
        ))}
      </CheckboxGroup>
      <div className="px-8 grid grid-cols-12 gap-x-2 mt-2">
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

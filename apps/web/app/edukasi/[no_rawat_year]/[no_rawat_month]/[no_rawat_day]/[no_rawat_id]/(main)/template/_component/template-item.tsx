"use client";

import { deleteEducationTemplate } from "@/dal/delete-education-template";
import { useConfirmDialog } from "@repo/ui/components/global/confirmation-dialog";
import { TrashIcon, AddDocumentIcon } from "@repo/ui/components/icons";
import { useRouter } from "next/navigation";
import { useRegPeriksa } from "../../../layout.client";
import { Checkbox } from "@repo/ui";
import { useCallback } from "react";

export type Template = {
  id: string;
  name: string;
  method_value: string;
  method_other: string | null;
  media_value: string;
  media_other: string | null;
  media_code: string | null;
  detail: string | null;
  topic_value: string;
  topic_other: string | null;
};

const MAPPING_TOPIK: Record<string, string> = {
  medic_care: "Asuhan Medis",
  nursing_care: "Asuhan Keperawatan",
  treatment: "Pengobatan",
  pain_management: "Manajemen Nyeri",
  nutrition: "Asuhan Gizi",
  registration: "Pendaftaran & Admisi",
  rehabilitation: "Rehabilitasi",
  medical_equipment_usage: "Pengguanaan Alat Medis",
  hand_hygyne: "Hand Hygyne",
  spirtial: "Rohani",
  procedure: "Prosedur & Perawatan",
};
export default function TemplateItem({ template }: { template: Template }) {
  const confirmDialog = useConfirmDialog();
  const router = useRouter();
  const regPeriksa = useRegPeriksa();

  const deleteTemplate = useCallback(async () => {
    const result = await confirmDialog.confirm({
      title: "Hapus Template Edukasi",
      description: `Anda yakin ingin menghapus tempalte edukasi "${template.name}"?`,
    });
    if (!result) return;
    if ((await deleteEducationTemplate(template.id)).success) {
      router.refresh();
    }
  }, [confirmDialog, template, router]);
  const createWithTemplate = async () => {
    const url = new URLSearchParams([["withTemplate", template.id]]);
    router.push(`/edukasi/${regPeriksa.no_rawat}/data/sekali?` + url);
  };

  return (
    <label className="border border-grey-100 has-checked:border-secondary-default rounded-2xl p-4 flex items-start gap-y-4 gap-x-2">
      <Checkbox value={template.id} className="self-center mx-2" />
      <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-2">
        <div>
          <p className="text-xs text-grey-400">Nama Template</p>
          <p className="text-sm font-semibold text-tertiary-default">
            {template.name}
          </p>
        </div>
        <div>
          <p className="text-xs text-grey-400">Topik Edukasi</p>
          <p className="text-sm font-semibold text-tertiary-default">
            {template.topic_value === "other"
              ? template.topic_other
              : MAPPING_TOPIK[template.topic_value]}
          </p>
        </div>
        <div className="col-span-2">
          <p className="text-xs text-grey-400">Materi:</p>
          <p className="text-sm text-grey-600 line-clamp-2">
            {template.detail}
          </p>
        </div>
      </div>

      {/* Eye detail */}
      <button
        className="w-10 self-stretch rounded-lg border border-gray-200 bg-grey-200 flex items-center justify-center shrink-0 hover:bg-white cursor-pointer transition-all"
        onClick={deleteTemplate}
      >
        <TrashIcon className="w-4 h-4 text-alert-negative" />
      </button>
      <button
        className="w-10 self-stretch rounded-lg border border-gray-200 bg-grey-200 flex items-center justify-center shrink-0 hover:bg-white cursor-pointer transition-all"
        onClick={createWithTemplate}
      >
        <AddDocumentIcon className="w-4 h-4 text-tertiary-default" />
      </button>
    </label>
  );
}

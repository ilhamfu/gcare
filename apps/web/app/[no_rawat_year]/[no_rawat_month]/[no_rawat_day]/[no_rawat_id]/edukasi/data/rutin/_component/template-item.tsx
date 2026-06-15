"use client";

import { Checkbox } from "@repo/ui";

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
export default function TemplateItem({
  template,
  selected = false,
  onSelectedChange = () => {},
}: {
  template: Template;
  selected?: boolean;
  onSelectedChange?: (value: boolean) => void;
}) {
  return (
    <label className="border border-grey-100 rounded-2xl p-4 flex items-start gap-y-4 gap-x-4">
      <Checkbox
        className="self-center"
        checked={selected}
        onCheckedChange={onSelectedChange}
      />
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
    </label>
  );
}

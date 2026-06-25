"use client";

import { Checkbox } from "@repo/ui";
import { MAPPING_TOPIK, Template } from "../../_util/type";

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
    <label className="has-checked:border-secondary-default border border-grey-100 rounded-2xl p-4 flex items-start gap-y-4 gap-x-4">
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

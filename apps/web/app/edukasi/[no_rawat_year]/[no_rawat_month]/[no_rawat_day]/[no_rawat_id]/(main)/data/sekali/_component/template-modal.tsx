import { Button } from "@repo/ui";
import { Dialog } from "@repo/ui/components/dialog";
import { use } from "react";
import { MAPPING_TOPIK, Template } from "../../_util/type";
function TemplateItem({
  template,
  onSelect,
}: {
  template: Template;
  onSelect: (template: Template) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(template)}
      className="border border-grey-100 rounded-2xl p-4 text-left flex items-start gap-y-4 gap-x-4 hover:shadow-xl transition-shadow hover:cursor-pointer"
    >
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
    </button>
  );
}

type TemplateModalProps = {
  className?: string;
  templates: Promise<Template[]>;
  onSelect: (template: Template) => void;
};
export default function TemplateModal({
  className,
  templates: templatesPromise,
  onSelect,
}: TemplateModalProps) {
  const template = use(templatesPromise);
  const handler = Dialog.createHandle();
  return (
    <Dialog.Root handle={handler}>
      <Dialog.Trigger
        render={
          <Button
            size="sm"
            variant="primary"
            type="button"
            className={className}
          />
        }
      >
        Pilih Template
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-20 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:opacity-50 supports-[-webkit-touch-callout:none]:absolute" />
        <Dialog.Popup className="fixed w-3xl flex right-0 top-0 bottom-0 flex-col gap-4 p-4 rounded-l-lg bg-white border border-white shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 ">
          <div className="flex justify-between">
            <Dialog.Title className="text-base font-bold text-tertiary-default">
              Pilih Template Edukasi
            </Dialog.Title>
            <Dialog.Close render={<Button size="sm" variant="text" />}>
              Ok
            </Dialog.Close>
          </div>
          <div className="flex flex-col gap-y-2">
            {template.length === 0 && (
              <div className="text-grey-400 text-center">
                Belum ada template edukasi
              </div>
            )}
            {template.map((item) => (
              <TemplateItem
                onSelect={(template) => {
                  handler.close();
                  onSelect(template);
                }}
                key={item.id}
                template={item}
              />
            ))}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

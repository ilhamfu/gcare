import { Button, Input } from "@repo/ui";
import { Dialog } from "@repo/ui/components/dialog";
import TemplateItem from "./template-item";
import { Dispatch, SetStateAction, use, useMemo, useState } from "react";
import { Template } from "../../_util/type";
import { SearchIcon } from "@repo/ui/components/icons";
import Fuse from "fuse.js";

export default function PickTemplateDialog({
  templates: templatesPromise,
  selectedTemplate: [selectedTemplate, setSelectedTemplate],
}: {
  templates: Promise<Template[]>;
  selectedTemplate: [Set<string>, Dispatch<SetStateAction<Set<string>>>];
}) {
  const template = use(templatesPromise);
  const [search, setSearch] = useState("");

  const fuse = useMemo(
    () =>
      new Fuse(template, {
        threshold: 0.6,
        keys: ["name"],
      }),
    [template],
  );

  const result = search
    ? fuse.search(search).map(({ item }) => {
        return item;
      })
    : template;

  return (
    <div className="col-span-full grid grid-cols-5">
      <Dialog.Root>
        <Dialog.Trigger render={<Button size="sm" className="col-span-4" />}>
          Pilih Template
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-20 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:opacity-50 supports-[-webkit-touch-callout:none]:absolute" />
          <Dialog.Popup className="fixed flex right-0 top-0 bottom-0 w-3xl flex-col gap-4 p-4 rounded-lg bg-white border border-white shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 ">
            <div className="flex items-center gap-x-2">
              <Dialog.Close className="text-alert-negative font-bold text-sm bg-white border-alert-negative hover:bg-alert-negative/10 border size-6 rounded-sm hover:shadow-md cursor-pointer">
                X
              </Dialog.Close>
              <Dialog.Title className="text-base font-bold text-tertiary-default">
                Pilih Template Edukasi
              </Dialog.Title>
            </div>
            <div className="flex flex-col gap-y-2">
              <div className="mb-2">
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.currentTarget.value)}
                  placeholder="Cari Template"
                  icon={<SearchIcon />}
                />
              </div>
              {result.length === 0 && (
                <div className="text-grey-400 text-center">
                  {search
                    ? "Template Edukasi tidak ditemukan"
                    : "Belum ada template edukasi"}
                </div>
              )}
              {result.map((item) => (
                <TemplateItem
                  key={item.id}
                  selected={selectedTemplate.has(item.id) ?? false}
                  onSelectedChange={(val) =>
                    setSelectedTemplate((prev) => {
                      const newMap = new Set(prev);
                      if (val) {
                        newMap.add(item.id);
                      } else {
                        newMap.delete(item.id);
                      }

                      return newMap;
                    })
                  }
                  template={item}
                />
              ))}
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
      <Button
        size="sm"
        variant="text"
        className="col-span-1"
        onClick={() => setSelectedTemplate(new Set())}
        disabled={selectedTemplate.size === 0}
      >
        Bersihkan
      </Button>

      <div className="mt-2 col-span-full flex flex-col gap-y-2">
        {template
          .filter((item) => selectedTemplate.has(item.id))
          .map((item) => (
            <TemplateItem
              key={item.id}
              selected={selectedTemplate.has(item.id) ?? false}
              onSelectedChange={(val) =>
                setSelectedTemplate((prev) => {
                  const newMap = new Set(prev);
                  if (val) {
                    newMap.add(item.id);
                  } else {
                    newMap.delete(item.id);
                  }

                  return newMap;
                })
              }
              template={item}
            />
          ))}
      </div>
    </div>
  );
}

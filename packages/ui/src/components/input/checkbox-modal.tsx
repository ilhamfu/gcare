import { Dialog } from "@base-ui/react";
import { cn } from "../../utils/cn";
import {
  icon_variant_class,
  input_class_base,
  input_text_variant_class,
  input_variant_class,
} from "./base";
import { ReactNode } from "react";
import { Input } from "./input";
import { CheckboxGroup, CheckboxWithLabel } from "./checkbox";
import { Button } from "../button";

type SelectableModalProps = {
  variant?: "md" | "sm";
  emptyText?: string;
  valueText?: (count: number) => string;
  prefix?: string;
  items?: { label: string; value: string }[];
  icon?: ReactNode;
  value: { selected: string[]; other: string };
  title?: string;
  className?: string;
  onValueChange: (
    par:
      | { selected: string[]; other: string }
      | ((prev: { selected: string[]; other: string }) => {
          selected: string[];
          other: string;
        }),
  ) => void;
};
export function CheckboxModal({
  variant = "sm",
  items = [],
  icon,
  prefix,
  value,
  emptyText,
  title,
  className,
  valueText = (count) => `${count} item(s) selected`,
  onValueChange,
}: SelectableModalProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        className={cn(
          "flex data-popup-open:border-secondary-default",
          input_class_base,
          input_variant_class[variant],
          className,
        )}
      >
        {icon && !prefix && (
          <div className={icon_variant_class[variant]}>{icon}</div>
        )}
        {prefix && (
          <span
            className={`text-gray-600 ${input_text_variant_class[variant]}`}
          >
            {prefix}
          </span>
        )}
        <span className={input_text_variant_class[variant]}>
          {value.selected.length === 0 && value.other === ""
            ? emptyText
            : valueText(value.selected.length + (value.other === "" ? 0 : 1))}
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-20 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:opacity-50 supports-[-webkit-touch-callout:none]:absolute" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 -mt-8 flex -translate-x-1/2 -translate-y-1/2 flex-col gap-4 p-4 rounded-lg bg-white border border-white shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 w-11/12 xl:max-w-max">
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <Dialog.Title className="text-base font-bold">
                {title}
              </Dialog.Title>
              <Dialog.Close render={<Button variant="text" size="sm" />}>
                OK
              </Dialog.Close>
            </div>
            <CheckboxGroup
              className="grid grid-cols-3 gap-x-6 gap-y-2"
              value={value.selected}
              onValueChange={(items) =>
                onValueChange((prev) => ({ ...prev, selected: items }))
              }
            >
              {items.map((item) => (
                <CheckboxWithLabel
                  key={item.value}
                  value={item.value}
                  label={item.label}
                />
              ))}
            </CheckboxGroup>
            <div className="flex gap-x-2 col-span-full items-center mt-4">
              <div className="flex-1">
                <Input
                  className="flex-1"
                  placeholder="Lainnya"
                  onChange={(e) =>
                    onValueChange((prev) => ({
                      ...prev,
                      other: e.currentTarget.value,
                    }))
                  }
                  value={value.other}
                  variant={variant}
                />
              </div>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

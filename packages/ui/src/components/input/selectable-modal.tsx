import { Dialog } from "@base-ui/react";
import { cn } from "../../utils/cn";
import {
  icon_variant_class,
  input_class_base,
  input_text_variant_class,
  input_variant_class,
} from "./base";
import { ReactNode, useState } from "react";
import { Radiobox, RadioboxWithLabel, RadioGroup } from "./radio";
import { Input } from "./input";
import { Button } from "../button";

type SelectableModalProps = {
  variant?: "md" | "sm";
  placeholder?: String;
  prefix?: string;
  items?: { value: string; label: string }[];
  icon?: ReactNode;
  value: { value: string; other: string };
  onValueChange: (par: { value: string; other: string }) => void;
};
export function SelectableModal({
  variant = "sm",
  placeholder,
  items = [],
  icon,
  prefix,
  value,
  onValueChange,
}: SelectableModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={cn(
          "flex data-popup-open:border-secondary-default",
          input_class_base,
          input_variant_class[variant],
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
          {value.value === "other"
            ? value.other !== ""
              ? value.other
              : placeholder
            : value.value !== ""
              ? items.find((item) => value.value === item.value)?.label ||
                placeholder
              : placeholder}
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-20 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:opacity-50 supports-[-webkit-touch-callout:none]:absolute" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 -mt-8 flex -translate-x-1/2 -translate-y-1/2 flex-col gap-4 p-4 rounded-lg bg-white border border-white shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 w-11/12 xl:max-w-max">
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <Dialog.Title className="text-base font-bold">
                {placeholder}
              </Dialog.Title>
              <Dialog.Close render={<Button size="sm" variant="text" />}>
                OK
              </Dialog.Close>
            </div>
            <Dialog.Description
              className="mt-4 grid grid-cols-3 gap-x-6 gap-y-2"
              render={
                <RadioGroup
                  value={value.value}
                  onValueChange={(val) => {
                    if (val !== "other") {
                      setOpen(false);
                    }
                    onValueChange({ value: val, other: "" });
                  }}
                />
              }
            >
              {items.map((item) => (
                <RadioboxWithLabel
                  key={item.value}
                  value={item.value}
                  label={item.label}
                />
              ))}
              <div className="flex gap-x-2 col-span-full items-center mt-4">
                <Radiobox value="other" />
                <div className="flex-1">
                  <Input
                    className="flex-1"
                    placeholder="Lainnya"
                    onChange={(e) =>
                      onValueChange({
                        value: "other",
                        other: e.currentTarget.value,
                      })
                    }
                    value={value.other}
                    variant={variant}
                  />
                </div>
              </div>
            </Dialog.Description>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

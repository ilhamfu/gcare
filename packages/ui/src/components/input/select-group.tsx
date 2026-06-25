import { Select as BaseSelect } from "@base-ui/react/select";
import {
  icon_variant_class,
  input_class_base,
  input_text_variant_class,
  input_variant_class,
} from "./base";
import { cn } from "../../utils/cn";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { ReactNode } from "react";
type SelectProps = {
  variant?: "md" | "sm";
  placeholder?: String;
  prefix?: string;
  items?: { value: string; items: { value: string; label: string }[] }[];
  icon?: ReactNode;
  nullable?: boolean;
  className?: string;
} & Omit<BaseSelect.Root.Props<string, false>, "children">;

export const SelectGroup = ({
  variant = "sm",
  className,
  placeholder,
  items = [],
  icon,
  prefix,
  nullable = false,
  ...rest
}: SelectProps) => {
  return (
    <BaseSelect.Root {...rest} items={items}>
      <BaseSelect.Trigger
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
        <BaseSelect.Value
          className={cn(
            input_text_variant_class[variant],
            "text-ellipsis line-clamp-1 text-left",
          )}
          placeholder={placeholder}
        />
        <BaseSelect.Icon className="ml-auto">
          <ChevronsUpDownIcon size="8" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner
          className="outline-hidden select-none z-10"
          sideOffset={8}
        >
          <BaseSelect.Popup
            className="
            group min-w-(--anchor-width) origin-(--transform-origin) 
            bg-clip-padding rounded-md bg-[canvas] text-gray-900 shadow-lg 
            shadow-gray-200 outline-1 outline-gray-200 transition-[transform,scale,opacity] 
            data-ending-style:scale-90 data-ending-style:opacity-0 data-[side=none]:min-w-[calc(var(--anchor-width)+1rem)] data-[side=none]:data-ending-style:transition-none 
            data-starting-style:scale-90 data-starting-style:opacity-0 data-[side=none]:data-starting-style:scale-100 data-[side=none]:data-starting-style:opacity-100 data-[side=none]:data-starting-style:transition-none 
            dark:shadow-none dark:outline-gray-300"
          >
            <BaseSelect.ScrollUpArrow
              className="
              top-0 z-1 
              flex h-4 w-full items-center justify-center 
              cursor-default rounded-md bg-[canvas] text-center text-xs 
              before:absolute data-[side=none]:before:-top-full before:left-0 before:h-full before:w-full before:content-['']"
            />
            <BaseSelect.List className="relative py-1 scroll-py-6 overflow-y-auto max-h-(--available-height)">
              {nullable && (
                <BaseSelect.Item
                  value={null}
                  className="
                  cursor-default grid grid-cols-[0.75rem_1fr] items-center 
                  gap-2 py-2 pr-4 pl-2.5 text-sm leading-4
                  outline-hidden select-none 
                  group-data-[side=none]:pr-12 group-data-[side=none]:text-base group-data-[side=none]:leading-4 
                  data-highlighted:relative data-highlighted:z-0 data-highlighted:before:absolute data-highlighted:before:inset-x-1 data-highlighted:before:inset-y-0 
                  data-highlighted:before:z-[-1] data-highlighted:before:rounded-sm data-highlighted:before:bg-black/20 pointer-coarse:py-2.5 pointer-coarse:text-[0.925rem]"
                >
                  <BaseSelect.ItemIndicator className="col-start-1">
                    <CheckIcon className="size-3" />
                  </BaseSelect.ItemIndicator>
                  <BaseSelect.ItemText
                    className={cn("col-start-2", variant === "sm" && "text-xs")}
                  >
                    -
                  </BaseSelect.ItemText>
                </BaseSelect.Item>
              )}
              {items.map(({ value, items }) => {
                return (
                  <BaseSelect.Group key={value}>
                    <BaseSelect.GroupLabel className="text-sm px-2 font-bold">
                      {value}
                    </BaseSelect.GroupLabel>

                    {items.map(({ label, value }) => (
                      <BaseSelect.Item
                        key={label}
                        value={value}
                        className="
                  cursor-default grid grid-cols-[0.75rem_1fr] items-center 
                  gap-2 py-2 pr-4 pl-2.5 text-sm leading-4
                  outline-hidden select-none 
                  group-data-[side=none]:pr-12 group-data-[side=none]:text-base group-data-[side=none]:leading-4 
                  data-highlighted:relative data-highlighted:z-0 data-highlighted:before:absolute data-highlighted:before:inset-x-1 data-highlighted:before:inset-y-0 
                  data-highlighted:before:z-[-1] data-highlighted:before:rounded-sm data-highlighted:before:bg-black/20 pointer-coarse:py-2.5 pointer-coarse:text-[0.925rem]"
                      >
                        <BaseSelect.ItemIndicator className="col-start-1">
                          <CheckIcon className="size-3" />
                        </BaseSelect.ItemIndicator>
                        <BaseSelect.ItemText
                          className={cn(
                            "col-start-2",
                            variant === "sm" && "text-xs",
                          )}
                        >
                          {label}
                        </BaseSelect.ItemText>
                      </BaseSelect.Item>
                    ))}
                  </BaseSelect.Group>
                );
              })}
            </BaseSelect.List>
            <BaseSelect.ScrollDownArrow
              className="
              z-1 flex h-4 w-full cursor-default items-center justify-center 
              rounded-md bg-[canvas] text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] bottom-0 
              data-[side=none]:before:-bottom-full"
            />
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
};

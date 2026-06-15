import { Popover as PrimitivePopover } from "@base-ui/react/popover";
import { twMerge } from "tailwind-merge";
import {
  icon_variant_class,
  input_class_base,
  input_text_variant_class,
  input_variant_class,
  type InputContainerProps,
} from "../base";
import { useCallback, useState } from "react";
import { CheckmarkIcon } from "../../icons";
import { cn } from "../../../utils/cn";
import dayjs, { Dayjs } from "dayjs";
import { CalendarPopup } from "./popup";

export type DateInputProps = Omit<InputContainerProps, "children"> & {
  min?: Dayjs | string;
  max?: Dayjs | string;
  defaultValue?: string;
  value?: string;
  onValueChange?: (new_val: string) => void;
  onBlur?: () => void;
  className?: string;
};

export const MONTH_NAME = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export const DateInput = ({
  icon,
  prefix,
  variant = "md",
  defaultValue,
  value,
  min,
  max,
  onValueChange,
  onBlur,
  className,
  ...rest
}: DateInputProps) => {
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState(
    () => dayjs(defaultValue) ?? dayjs(),
  );
  const currentValue = value !== undefined ? dayjs(value) : internal;

  const minProps = typeof min == "string" ? dayjs(min) : min;
  const maxProps = typeof max == "string" ? dayjs(max) : max;

  const handleChange = useCallback(
    (new_val: Dayjs) => {
      setInternal(new_val);
      if (value && onValueChange === undefined) return;
      if (onValueChange) return onValueChange(new_val.format("YYYY-MM-DD"));
    },
    [value, onValueChange],
  );

  const { month, year, day } = {
    month: currentValue.month() + 1,
    year: currentValue.year(),
    day: currentValue.date(),
  };

  return (
    <PrimitivePopover.Root open={open} onOpenChange={(_open) => setOpen(_open)}>
      <PrimitivePopover.Trigger
        className={cn(
          `border border-grey-600 bg-white px-3 flex items-center gap-x-2 group/input focus-within:border-secondary-default 
            aria-invalid:not-focus:not-placeholder-shown:border-alert-negative disabled:border-grey-400`,
          input_variant_class[variant],
          "data-popup-open:border-secondary-default!",
          className,
        )}
        onBlur={onBlur}
        {...rest}
      >
        {icon && !prefix && (
          <div className={icon_variant_class[variant]}>{icon}</div>
        )}
        {prefix && (
          <span
            className={cn(`text-gray-600`, input_text_variant_class[variant])}
          >
            {prefix}
          </span>
        )}
        <div
          className={twMerge(
            "w-full focus:outline-none flex-1 disabled:bg-transparent disabled:text-grey-400 text-left",
            input_text_variant_class[variant],
          )}
        >
          {day.toString().padStart(2, "0")} {MONTH_NAME[month - 1]} {year}
        </div>
        <div
          className={cn(
            `hidden group-has-[:not(:focus):not(:placeholder-shown):valid]/input:block group-has-[.invalid:not(:focus):not(:placeholder-shown)]/input:hidden `,
            icon_variant_class[variant],
          )}
        >
          <CheckmarkIcon className="text-alert-positive" />
        </div>
      </PrimitivePopover.Trigger>
      <PrimitivePopover.Portal>
        <PrimitivePopover.Positioner side="bottom" align="start" sideOffset={8}>
          <PrimitivePopover.Popup>
            <CalendarPopup
              min={minProps}
              max={maxProps}
              current={currentValue}
              setCurrent={(cb) => {
                const { date, close } = cb(currentValue);
                handleChange(date);
                if (close) setOpen(false);
              }}
            />
          </PrimitivePopover.Popup>
        </PrimitivePopover.Positioner>
      </PrimitivePopover.Portal>
    </PrimitivePopover.Root>
  );
};

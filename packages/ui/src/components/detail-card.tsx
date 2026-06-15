import clsx from "clsx";
import type { ReactNode } from "react";
import { cn } from "../utils/cn";

const detail_card_size_class = {
  lg: { label: "text-base", detail: "text-lg" },
  md: { label: "text-sm", detail: "text-base" },
  sm: { label: "text-xs", detail: "text-sm" },
  xs: { label: "text-2xs", detail: "text-2xs" },
  xxs: { label: "text-3xs", detail: "text-3xs" },
};

export type DetailCardProps = {
  size?: keyof typeof detail_card_size_class;
  label: String;
  children?: ReactNode;
};

export function DetailCard({
  size = "md",
  label = "",
  children,
}: DetailCardProps) {
  return (
    <div className="flex flex-col">
      <span
        className={cn("text-grey-400", detail_card_size_class[size]["label"])}
      >
        {label}
      </span>
      <div className="flex-1 items-center flex">
        <span
          className={cn(
            "font-semibold text-tertiary-default",
            detail_card_size_class[size]["detail"],
          )}
        >
          {children}
        </span>
      </div>
    </div>
  );
}

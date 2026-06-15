import { ReactNode } from "react";
import { cn } from "../utils/cn";

const SIZE_CLASS = {
  md: " py-3 rounded-xl",
  sm: " py-2 rounded-lg",
};
export const TEXT_VARIANT_CLASS = {
  md: "text-base",
  sm: "text-sm",
};
export const ICON_VARIANT_CLASS = {
  md: "h-5 w-5",
  sm: "h-4 w-4",
};

export type PlaceholderFieldProps = {
  children: ReactNode;
  variant?: "sm" | "md";
  postfix?: ReactNode;
  icon?: ReactNode;
  prefix?: ReactNode;
  className?: string;
};
export const PlaceholderField = ({
  children,
  className,
  variant = "sm",
  prefix,
  icon,
}: PlaceholderFieldProps) => {
  return (
    <div
      className={cn(
        "border  bg-white px-3 flex items-center gap-x-2 group/input border-grey-400",
        SIZE_CLASS[variant],
        className,
      )}
    >
      {icon && !prefix && (
        <div className={ICON_VARIANT_CLASS[variant]}>{icon}</div>
      )}
      {prefix && (
        <span className={`text-gray-600 ${TEXT_VARIANT_CLASS[variant]}`}>
          {prefix}
        </span>
      )}
      <div className={TEXT_VARIANT_CLASS[variant]}>{children}</div>
    </div>
  );
};

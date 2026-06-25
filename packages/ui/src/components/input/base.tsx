import type { ReactNode } from "react";
import { CheckmarkIcon } from "../icons";
import { cn } from "../../utils/cn";

export const input_class_base = `border border-grey-600 bg-white px-3 flex items-center gap-x-2 group/input focus-within:border-secondary-default 
has-[:not(:focus):not(:placeholder-shown):invalid]:border-alert-negative 
has-aria-invalid:has-[:not(:focus-within):not(:placeholder-shown)]:border-alert-negative has-[:disabled]:border-grey-400`;

export const input_variant_class = {
  md: "py-3 rounded-xl",
  sm: "py-2 rounded-lg",
};
export const input_text_variant_class = {
  md: "text-base",
  sm: "text-sm",
};

export const icon_variant_class = {
  md: "h-5 w-5",
  sm: "h-4 w-4",
};

export type InputContainerProps = {
  children: ReactNode;
  variant?: "sm" | "md";
  postfix?: ReactNode;
  icon?: ReactNode;
  prefix?: ReactNode;
  className?: string;
};

export function InputContainer({
  children,
  className,
  variant = "md",
  prefix,
  icon,
}: InputContainerProps) {
  return (
    <label
      className={cn(input_class_base, input_variant_class[variant], className)}
    >
      {icon && !prefix && (
        <div className={icon_variant_class[variant]}>{icon}</div>
      )}
      {prefix && (
        <span className={`text-gray-600 ${input_text_variant_class[variant]}`}>
          {prefix}
        </span>
      )}
      {children}
      <div
        className={`${icon_variant_class[variant]} hidden group-has-focus-within/input:hidden group-has-aria-invalid/input:hidden group-has-valid/input:group-has-data-dirty/input:group-not-focus-within/input:block`}
      >
        <CheckmarkIcon className="text-alert-positive" />
      </div>
    </label>
  );
}

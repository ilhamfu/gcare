import { TextareaHTMLAttributes } from "react";
import {
  input_class_base,
  input_text_variant_class,
  input_variant_class,
} from "./base";
import { cn } from "../../utils/cn";

export type TextAreaProps = {
  variant?: "sm" | "md";
} & TextareaHTMLAttributes<HTMLTextAreaElement>;
export function TextArea({ variant = "sm", ...rest }: TextAreaProps) {
  return (
    <textarea
      className={cn(
        "focus:outline-none",
        input_class_base,
        input_variant_class[variant],
        input_text_variant_class[variant],
      )}
      rows={4}
      {...rest}
    />
  );
}

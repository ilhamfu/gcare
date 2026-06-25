import type { InputHTMLAttributes } from "react";
import { Input as PrimitiveInput } from "@base-ui/react/input";
import {
  input_text_variant_class,
  InputContainer,
  type InputContainerProps,
} from "./base";
import { cn } from "../../utils/cn";

export type InputProps = Omit<InputContainerProps, "children"> &
  InputHTMLAttributes<HTMLInputElement>;

export const Input = ({
  className,
  variant = "sm",
  icon,
  prefix,
  postfix,
  ...rest
}: InputProps) => {
  return (
    <InputContainer
      icon={icon}
      postfix={postfix}
      prefix={prefix}
      variant={variant}
      className={className}
    >
      <PrimitiveInput
        className={cn(
          "w-full focus:outline-none flex-1 disabled:bg-transparent disabled:text-grey-400 appearance-none [&::-webkit-calendar-picker-indicator]:appearance-none [&::-webkit-calendar-picker-indicator]:hidden",
          input_text_variant_class[variant],
        )}
        {...rest}
      />
    </InputContainer>
  );
};

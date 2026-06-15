import { Checkbox as PrimitiveCheckbox } from "@base-ui/react/checkbox";
import type { CheckboxRootProps } from "@base-ui/react/checkbox";
import { twMerge } from "tailwind-merge";
import { CheckmarkIcon } from "../icons";
import { cn } from "../../utils/cn";

export { CheckboxGroup } from "@base-ui/react/checkbox-group";

export type CheckboxProps = CheckboxRootProps;
export type CheckboxWithLabelProps = CheckboxProps & {
  labelClassName?: string;
  label?: string;
};

export function Checkbox({ className, ...rest }: CheckboxProps) {
  return (
    <PrimitiveCheckbox.Root
      {...rest}
      className={(state) =>
        twMerge(
          "text-center text-white w-5 h-5 rounded-md flex items-center justify-center transition-all cursor-pointer border-2 ",
          state.checked
            ? "bg-primary-default border-primary-default"
            : "bg-white border-grey-400",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <PrimitiveCheckbox.Indicator>
        <CheckmarkIcon className="size-4" />
      </PrimitiveCheckbox.Indicator>
    </PrimitiveCheckbox.Root>
  );
}

export function CheckboxWithLabel({
  labelClassName = "",
  label = "",
  ...rest
}: CheckboxWithLabelProps) {
  return (
    <label
      className={cn(
        labelClassName,
        "flex gap-x-2 items-center select-none text-sm",
      )}
    >
      <Checkbox {...rest} />
      {label}
    </label>
  );
}

import { Radio as PrimitiveCheckbox } from "@base-ui/react/radio";
import type { RadioRootProps } from "@base-ui/react/radio";
import { twMerge } from "tailwind-merge";
import { cn } from "../../utils/cn";

export type RadioboxProps = RadioRootProps;
export type RadioboxWithLabelProps = RadioboxProps & {
  labelClassName?: string;
  label?: string;
};

export { RadioGroup } from "@base-ui/react/radio-group";

export function Radiobox({ className, ...rest }: RadioboxProps) {
  return (
    <PrimitiveCheckbox.Root
      {...rest}
      className={(state) =>
        twMerge(
          "text-center text-white w-5 h-5 rounded-full flex items-center justify-center transition-all cursor-pointer border-2 ",
          state.checked
            ? "bg-primary-default border-primary-default"
            : "bg-white border-grey-400",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <PrimitiveCheckbox.Indicator>
        <div className="size-2 rounded-full bg-white" />
      </PrimitiveCheckbox.Indicator>
    </PrimitiveCheckbox.Root>
  );
}

export function RadioboxWithLabel({
  labelClassName = "",
  label = "",
  ...rest
}: RadioboxWithLabelProps) {
  return (
    <label
      className={cn(
        labelClassName,
        "flex gap-x-2 items-center select-none text-nowrap text-sm",
      )}
    >
      <Radiobox {...rest} />
      {label}
    </label>
  );
}

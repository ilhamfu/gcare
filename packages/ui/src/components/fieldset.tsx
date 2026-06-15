import { Field as PrimitiveField } from "@base-ui/react/field";
import { cn } from "../utils/cn";
import { useMemo } from "react";

export function Field({ children, className, ...props }: FieldProps) {
  return (
    <PrimitiveField.Root className={cn("flex flex-col", className)} {...props}>
      {children}
    </PrimitiveField.Root>
  );
}

export function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>;
}) {
  const content = useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ];

    return (
      <ul className="mt-1 text-xs text-red-400 empty:hidden">
        {uniqueErrors.map(
          (error, index) =>
            error?.message && <li key={index}>{error.message}</li>,
        )}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return content;
}

export function FieldLabel({
  className,
  ...props
}: PrimitiveField.Label.Props) {
  return (
    <PrimitiveField.Label
      className={cn("text-sm text-grey-600 mb-1 block ", className)}
      {...props}
    />
  );
}

export function FieldDescription(props: PrimitiveField.Description.Props) {
  return <PrimitiveField.Description {...props} />;
}

type FieldProps = {} & PrimitiveField.Root.Props;

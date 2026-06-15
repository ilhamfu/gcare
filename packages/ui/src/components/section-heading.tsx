import { cn } from "../utils/cn";

type SectionHeadingProps = React.HTMLAttributes<HTMLHeadingElement>;

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <h2 className={cn("text-base font-bold text-tertiary-default", className)}>
      {children}
    </h2>
  );
}

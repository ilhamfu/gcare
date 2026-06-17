import { Button } from "@repo/ui";
import { Dialog } from "@repo/ui/components/dialog";
import { cn } from "@repo/ui/utils/cn";

type TemplateModalProps = {
  className?: string;
};
export default function TemplateModal({ className }: TemplateModalProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={
          <Button
            size="sm"
            variant="primary"
            type="button"
            className={className}
          />
        }
      >
        Pilih Template
      </Dialog.Trigger>
    </Dialog.Root>
  );
}

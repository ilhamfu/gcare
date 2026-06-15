export { Dialog } from "@base-ui/react";

import { Dialog } from "@base-ui/react";
import { ReactNode } from "react";
import { DangerIcon } from "./icons/danger";
import { InfoIcon } from "./icons/info";
import { cn } from "../utils/cn";
import { Button } from "./button";

export const createDialogHandler = Dialog.createHandle;
export const DialogTrigger = Dialog.Trigger;

export function ConfirmDialog<Payload = unknown>({
  handle,
  title,
  description,
  dialogType = "info",
  confirmIcon,
  confirmText = "Ok",
}: {
  handle: Dialog.Handle<Payload>;
  title: string;
  description: string;
  dialogType: "danger" | "info";
  confirmIcon?: ReactNode;
  confirmText?: string;
}) {
  return (
    <Dialog.Root handle={handle}>
      <Dialog.Portal className="fixed inset-0">
        <Dialog.Backdrop className="fixed inset-0 bg-black/40 min-h-dvh min-w-dvw" />
        <Dialog.Viewport className="relative">
          <Dialog.Popup className="mx-auto  bg-white rounded-2xl shadow-xl w-80 overflow-visible mt-6">
            <div className="relative px-6 pt-8 pb-5">
              <div
                className={cn(
                  `absolute -top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center shadow-md`,
                  dialogType === "danger"
                    ? "bg-alert-warning"
                    : "bg-secondary-default",
                )}
              >
                {dialogType === "danger" ? (
                  <DangerIcon className="w-5 h-5 text-white" />
                ) : (
                  <InfoIcon className="w-5 h-5 text-white" />
                )}
              </div>
              <h3 className="text-base font-bold text-tertiary-default mb-1">
                {title}
              </h3>
              <p className="text-sm text-grey-500 leading-relaxed">
                {description}
              </p>
            </div>
            <div className="flex *:flex-1 gap-2 px-6 pb-5">
              <Button
                variant={dialogType === "danger" ? "outline-danger" : "primary"}
                size="sm"
                icon={confirmIcon}
              >
                {confirmText}
              </Button>
              <Dialog.Close
                render={
                  <Button variant="outline" size="sm">
                    Batal
                  </Button>
                }
              />
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

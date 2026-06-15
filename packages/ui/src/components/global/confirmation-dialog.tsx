"use client";
import { Dialog } from "@base-ui/react";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";
import { cn } from "../../utils/cn";
import { DangerIcon } from "../icons/danger";
import { InfoIcon } from "../icons/info";
import { Button } from "../button";

type ConfirmDialogProp = {
  title: string;
  description?: string;
  dialogType?: "info" | "danger";
  confirmIcon?: ReactNode;
  confirmText?: string;
};
type ConfirmDialogContextType = {
  confirm: (props: ConfirmDialogProp) => Promise<boolean>;
};
const ConfirmDialogContext = createContext<ConfirmDialogContextType | null>(
  null,
);

export const useConfirmDialog = () => {
  const ctx = useContext(ConfirmDialogContext);
  if (!ctx) throw new Error("must be used inside ConfirmDialogProvider");
  return ctx;
};

export const ConfirmDialogProvider = ({
  children,
}: {
  children?: ReactNode;
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const [dialog, setDialog] = useState<ConfirmDialogProp | null>(null);

  const [resRej, setResolve] = useState<{
    resolve: (value: boolean | PromiseLike<boolean>) => void;
    reject: () => void;
  } | null>(null);

  const confirm = useCallback((props: ConfirmDialogProp) => {
    return new Promise<boolean>((resolve, reject) => {
      setOpen(true);
      setDialog(props);
      setResolve({
        resolve,
        reject,
      });
    });
  }, []);

  return (
    <ConfirmDialogContext.Provider
      value={{
        confirm,
      }}
    >
      {children}
      {dialog && (
        <BaseDialog
          open={open}
          {...dialog}
          confirm={(res) => {
            resRej?.resolve(res);
            setOpen(false);
          }}
        />
      )}
    </ConfirmDialogContext.Provider>
  );
};

const BaseDialog = ({
  open,
  title,
  description,
  dialogType = "info",
  confirmIcon,
  confirmText = "Ok",
  confirm,
}: ConfirmDialogProp & { open: boolean; confirm?: (ada: boolean) => void }) => {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(newOpen) => {
        !newOpen && confirm && confirm(false);
      }}
    >
      <Dialog.Portal className="fixed inset-0">
        <Dialog.Backdrop className="fixed inset-0 bg-black/40 min-h-dvh min-w-dvw" />
        <Dialog.Viewport className="relative">
          <Dialog.Popup className="mx-auto  bg-white rounded-2xl shadow-xl w-80 overflow-visible mt-16">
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
                onClick={() => confirm && confirm(true)}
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
};

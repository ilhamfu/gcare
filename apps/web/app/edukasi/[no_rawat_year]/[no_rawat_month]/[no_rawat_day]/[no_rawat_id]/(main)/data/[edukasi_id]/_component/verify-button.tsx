"use client";
import { Button } from "@repo/ui";
import { Dialog } from "@repo/ui/components/dialog";
import { CircleCheckIcon } from "@repo/ui/components/icons";
import VerificationModal, {
  VerifyDialogPayload,
} from "../../_component/verification-modal";
import { EducationItemType } from "../../_util/type";
import { useState } from "react";

export default function VerificationButton({
  item,
}: {
  item: EducationItemType;
}) {
  const [handler] = useState(() => Dialog.createHandle<VerifyDialogPayload>());
  return (
    <>
      <VerificationModal handle={handler} />
      <Dialog.Trigger
        render={
          <Button size="sm" variant="primary" icon={<CircleCheckIcon />} />
        }
        handle={handler}
        payload={item}
      >
        Verifikasi
      </Dialog.Trigger>
    </>
  );
}

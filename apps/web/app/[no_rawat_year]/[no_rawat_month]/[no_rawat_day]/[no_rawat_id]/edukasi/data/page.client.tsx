"use client";

import { Button, ButtonLink } from "@repo/ui";
import EducationItem from "./_component/education-item";
import { useRegPeriksa } from "../layout.client";
import { EducationItemType } from "./_util/type";
import { useState } from "react";
import { Dialog } from "@repo/ui/components/dialog";
import VerificationModal, {
  DialogPayload,
} from "./_component/verification-modal";
import {
  AddDocumentIcon,
  CircleCheckClipIcon,
} from "@repo/ui/components/icons";

export default function EducationDataClientPage({
  data,
}: {
  data: Promise<EducationItemType[]>;
}) {
  const [verificationModalHandler] = useState(() =>
    Dialog.createHandle<DialogPayload>(),
  );
  const regPeriksa = useRegPeriksa();
  return (
    <>
      <div className="flex-1 overflow-y-auto scroll-py-32">
        <EducationItem items={data} verifyHandler={verificationModalHandler} />
      </div>
      <div className="grid grid-cols-[1fr_2fr_2fr] gap-x-2 mt-4">
        <Dialog.Trigger
          handle={verificationModalHandler}
          render={
            <Button
              variant="secondary"
              className="flex-1"
              size="sm"
              icon={<CircleCheckClipIcon />}
            />
          }
        >
          Verifikasi
        </Dialog.Trigger>
        <ButtonLink
          href={`/${regPeriksa.no_rawat}/edukasi/data/sekali`}
          className="flex-2"
          size="sm"
          icon={<AddDocumentIcon />}
        >
          Tambah Edukasi
        </ButtonLink>
        <ButtonLink
          href={`/${regPeriksa.no_rawat}/edukasi/data/rutin`}
          className="flex-2"
          size="sm"
          icon={<AddDocumentIcon />}
        >
          Tambah Edukasi Rutin
        </ButtonLink>
      </div>
      <VerificationModal handle={verificationModalHandler} />
    </>
  );
}

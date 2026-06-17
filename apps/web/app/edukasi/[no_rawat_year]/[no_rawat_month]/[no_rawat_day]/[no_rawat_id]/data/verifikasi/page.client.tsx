"use client";
import UnverifiedEducationList from "./_component/unverified-education-list";
import { CheckboxGroup } from "@repo/ui/components/input/checkbox";
import { Button } from "@repo/ui";
import { getOrAssertPreVerification } from "@/dal/assert-pre-verification";
import { getUnverifiedEducationFromEncounterCode } from "@/dal/get-education-from-encounter-code";
import { Dispatch, SetStateAction, useCallback, useRef, useState } from "react";
import VerificationPatientInfoRow from "./_component/info-row";
import Webcam from "react-webcam";
import * as tus from "tus-js-client";
import { v7 as uuidv7 } from "uuid";
import { verifyEducations } from "@/dal/verify-educations";
import { useRouter } from "next/navigation";
import { useRegPeriksa } from "../../layout.client";
export function EducationClientPage({
  preVerify,
  education,
}: {
  preVerify: Awaited<ReturnType<typeof getOrAssertPreVerification>>;
  education: ReturnType<typeof getUnverifiedEducationFromEncounterCode>;
}) {
  const [selected, setSelected] = useState(() => preVerify.defaultSelected);
  const [verifying, setVerifying] = useState(false);
  return (
    <div className="flex-1 px-8 py-6 flex flex-col overflow-y-hidden">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-tertiary-default">
              Verifikasi Edukasi
            </h1>
          </div>
        </div>
      </div>
      <VerificationPatientInfoRow preVerify={preVerify} />
      {!verifying ? (
        <FirstStep
          selected={[selected, setSelected]}
          verify={[verifying, setVerifying]}
          preVerify={preVerify}
          education={education}
        />
      ) : (
        <SecondStep
          selected={[selected, setSelected]}
          verify={[verifying, setVerifying]}
          preVerify={preVerify}
          education={education}
        />
      )}
    </div>
  );
}

export function FirstStep({
  education,
  preVerify,
  selected: [selected, setSelected],
  verify: [_, setVerify],
}: {
  education: ReturnType<typeof getUnverifiedEducationFromEncounterCode>;

  preVerify: Awaited<ReturnType<typeof getOrAssertPreVerification>>;
  selected: [string[], Dispatch<SetStateAction<string[]>>];
  verify: [boolean, Dispatch<SetStateAction<boolean>>];
}) {
  const router = useRouter();
  return (
    <>
      <CheckboxGroup
        value={selected}
        onValueChange={setSelected}
        className="flex-1 overflow-y-auto mt-6"
      >
        <UnverifiedEducationList items={education} />
      </CheckboxGroup>
      <div className="mt-6 grid grid-cols-12 gap-x-2">
        <Button
          onClick={() => router.back()}
          variant="secondary"
          size="sm"
          className="col-span-3"
        >
          Batal
        </Button>
        <Button
          variant="primary"
          size="sm"
          className="col-span-9"
          disabled={selected.length === 0}
          onClick={() => setVerify(true)}
        >
          {preVerify.verificationType === "camera"
            ? "Ambil Gambar"
            : "Tanda Tangan"}
        </Button>
      </div>
    </>
  );
}

export function SecondStep({
  education,
  preVerify,
  selected: [selected, setSelected],
  verify: [_, setVerify],
}: {
  education: ReturnType<typeof getUnverifiedEducationFromEncounterCode>;
  preVerify: Awaited<ReturnType<typeof getOrAssertPreVerification>>;
  selected: [string[], Dispatch<SetStateAction<string[]>>];
  verify: [boolean, Dispatch<SetStateAction<boolean>>];
}) {
  const webcamRef = useRef<Webcam>(null);
  const regPeriksa = useRegPeriksa();
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);

  const uploadImage = useCallback(async () => {
    if (!image) return;

    const fileBuffer = await fetch(image).then((response) => response.blob());
    const uploadedFile = await new Promise<string | null>((resolve, reject) => {
      const fileName = uuidv7();
      const upload = new tus.Upload(fileBuffer, {
        endpoint: "/upload/",
        retryDelays: [0, 3000, 5000, 10000, 20000],
        metadata: {
          filename: `${fileName}.png`,
          filetype: "image/png",
        },
        onError: function (error) {
          return reject(error);
        },
        onSuccess: function () {
          return resolve(upload.url);
        },
      });

      return upload.findPreviousUploads().then(function (previousUploads) {
        const currPreviousUpload = previousUploads.at(0);
        if (currPreviousUpload) {
          upload.resumeFromPreviousUpload(currPreviousUpload);
        }

        upload.start();
      });
    });
    if (!uploadedFile) return;

    const result = await verifyEducations({
      educationIds: selected,
      signerRelation: preVerify.signerRelation,
      proof: uploadedFile,
      verificationMethod: preVerify.verificationType,
      signerName: preVerify.signerName,
      otherSignerRelation: preVerify.otherSignerRelation,
    });

    if (result.success)
      return router.replace(`/edukasi/${regPeriksa.no_rawat}/data`);
    console.log(result.errors);
  }, [selected, image]);
  return (
    <>
      <div className="mt-6 grid grid-cols-10 gap-x-2">
        <Button
          variant="secondary"
          size="sm"
          className="col-span-2"
          onClick={() => setVerify(false)}
        >
          Batal
        </Button>
        <Button
          variant="primary"
          size="sm"
          className="col-span-4"
          disabled={!!image}
          onClick={() => {
            if (!webcamRef.current) return;
            setImage(webcamRef.current.getScreenshot());
          }}
        >
          Ambil Gambar
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="col-span-4"
          disabled={!image}
          onClick={() => uploadImage()}
        >
          Selesai
        </Button>
      </div>
      <div className="flex flex-col gap-y-4 p-4 flex-1 border border-grey-200 rounded-2xl mt-4">
        <div className="grid grid-cols-3">
          <span className="place-self-center text-center col-start-2 col-span-1 text-sm text-grey-400">
            Ambil Live Foto
          </span>
          <Button
            variant="text"
            size="sm"
            disabled={!image}
            className="place-self-end"
            onClick={() => setImage(null)}
          >
            Ambil Ulang
          </Button>
        </div>
        <div className="flex-1">
          {image ? (
            <img
              src={image}
              className="-scale-x-100 mx-auto"
              alt="Gambar yang di ambil"
            />
          ) : (
            <Webcam
              ref={webcamRef}
              audio={false}
              disablePictureInPicture={true}
              className="-scale-x-100 mx-auto h-full"
              screenshotFormat="image/png"
            />
          )}
        </div>
      </div>
    </>
  );
}

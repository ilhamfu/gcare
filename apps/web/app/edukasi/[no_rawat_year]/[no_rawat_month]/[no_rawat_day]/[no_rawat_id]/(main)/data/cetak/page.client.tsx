"use client";
import { assertInitialStudy } from "@/dal/assert-initial-study";
import { getVerifiedEducationFromEncounterCode } from "@/dal/get-education-from-encounter-code";
import { getRegPeriksaOrNotFound } from "@/dal/get-reg-periksa-or-not-found";
import EducationDocument from "@/pdf/document/education";
import dynamic from "next/dynamic";

const DynamicPdfViewer = dynamic(
  () => import("@react-pdf/renderer").then((e) => e.PDFViewer),
  { ssr: false },
);

export default function PrintEducationClientPage({
  rp,
  initialStudy,
  educations,
}: {
  rp: Awaited<ReturnType<typeof getRegPeriksaOrNotFound>>;
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
  educations: Awaited<ReturnType<typeof getVerifiedEducationFromEncounterCode>>;
}) {
  return (
    <DynamicPdfViewer style={{ height: "100%", width: "100%" }}>
      <EducationDocument
        rp={rp}
        initialStudy={initialStudy}
        educations={educations}
      />
    </DynamicPdfViewer>
  );
}

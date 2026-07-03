"use client";
import { DetailCard } from "@repo/ui";
import { SessionPayload } from "@/db/schema";
import { MAPPING_RECIPIENT } from "#/edukasi/_util/mapping";
import { useRegPeriksa } from "../../../layout.client";

export default function VerificationPatientInfoRow({
  preVerify,
}: {
  preVerify: NonNullable<SessionPayload["preVerification"]>;
}) {
  const regPeriksa = useRegPeriksa();

  const signerRelation =
    preVerify.signerRelation === "other"
      ? preVerify.otherSignerRelation
      : MAPPING_RECIPIENT[preVerify.signerRelation];

  const signerName =
    preVerify.signerRelation !== "only-patient"
      ? preVerify.signerName
      : regPeriksa.nm_pasien || "";
  return (
    <div className="flex items-center gap-8">
      <DetailCard size="sm" label="No. Rawat">
        {regPeriksa.no_rawat}
      </DetailCard>
      <DetailCard size="sm" label="No. RM">
        {regPeriksa.no_rkm_medis}
      </DetailCard>
      <DetailCard size="sm" label="Nama Pasien">
        {regPeriksa.nm_pasien}
      </DetailCard>
      <DetailCard size="sm" label="Penanda Tangan">
        {signerRelation} - {signerName}
      </DetailCard>
    </div>
  );
}

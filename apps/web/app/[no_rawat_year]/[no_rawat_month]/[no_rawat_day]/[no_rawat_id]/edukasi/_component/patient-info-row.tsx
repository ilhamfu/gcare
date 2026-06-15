"use client";
import { DetailCard } from "@repo/ui";
import { useRegPeriksa } from "../layout.client";

export default function PatientInfoRow() {
  const regPeriksa = useRegPeriksa();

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
    </div>
  );
}

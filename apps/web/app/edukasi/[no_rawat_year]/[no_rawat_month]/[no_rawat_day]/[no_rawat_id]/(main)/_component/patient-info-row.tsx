"use client";
import { DetailCard } from "@repo/ui";
import { useRegPeriksa } from "../(main)/layout.client";
import { cn } from "@repo/ui/utils/cn";

export default function PatientInfoRow({ className }: { className?: string }) {
  const regPeriksa = useRegPeriksa();

  return (
    <div className={cn("flex items-center gap-8", className)}>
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

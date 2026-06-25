import { getEducationsByIdOrNotFound } from "@/dal/get-educetion-by-id-or-not-found";
import { encounterCodeFromParams, NoRawatParams } from "../../../../_util";
import { BackButton } from "../../../data/[edukasi_id]/_component/back-button";
import { cn } from "@repo/ui/utils/cn";

export default async function PageTitle({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams & { edukasi_id: string }>;
}) {
  const params = await paramsPromise;

  const data = await getEducationsByIdOrNotFound(
    encounterCodeFromParams(params),
    params.edukasi_id,
  );

  return (
    <div className="px-8 flex items-center gap-3 mb-5">
      <BackButton />
      <h2 className="text-xl font-bold text-tertiary-default">Edukasi</h2>
      <span
        className={cn(
          "px-3 py-1 rounded-full text-xs font-bold text-white",
          data.verification ? "bg-gray-700" : " bg-alert-warning",
        )}
      >
        {data.verification ? "Sudah Diverifikasi" : "Belum Diverifikasi"}
      </span>
    </div>
  );
}

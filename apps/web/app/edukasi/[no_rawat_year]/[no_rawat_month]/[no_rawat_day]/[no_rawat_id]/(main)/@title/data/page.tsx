import { ButtonLink } from "@repo/ui";
import { encounterCodeFromParams, NoRawatParams } from "../../../_util";

export default async function PageTitle({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams & { edukasi_id: string }>;
}) {
  const params = await paramsPromise;
  return (
    <div className="mx-8 flex items-center justify-between mb-4">
      <h1 className="text-xl font-bold text-tertiary-default">Data Edukasi</h1>
      <ButtonLink
        href={`/edukasi/${encounterCodeFromParams(params)}/data/cetak`}
        size="sm"
        variant="secondary"
      >
        Cetak
      </ButtonLink>
    </div>
  );
}

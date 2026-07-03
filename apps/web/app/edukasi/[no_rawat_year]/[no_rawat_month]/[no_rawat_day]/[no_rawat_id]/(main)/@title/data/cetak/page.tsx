import { cn } from "@repo/ui/utils/cn";
import { NoRawatParams } from "../../../../_util";
import { BackButton } from "../../../_component/back-button";

export default async function PageTitle({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams & { edukasi_id: string }>;
}) {
  const params = await paramsPromise;

  return (
    <div className="px-8 flex items-center gap-3 mb-5">
      <BackButton />
      <h2 className="text-xl font-bold text-tertiary-default">Edukasi</h2>
    </div>
  );
}

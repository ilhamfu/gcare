import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../_util";
import PatientInfoRow from "../_component/patient-info-row";
import { Button, ButtonLink } from "@repo/ui";
import { getEducationTemplatesForEncounterCode } from "@/dal/get-education-template-for-encounter-code";
import TemplateItem from "../_component/template-item";
import { handleRedirect } from "@/dal/util";
import { TemplateIcon } from "@repo/ui/components/icons/template";
import { TrashIcon } from "@repo/ui/components/icons";

export default async function EducationDataPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  const encounterCode = encounterCodeFromParams(params);
  const templates = await handleRedirect(async () => {
    await assertInitialStudy(encounterCode);
    return await getEducationTemplatesForEncounterCode(encounterCode);
  });

  return (
    <div className="flex-1 px-8 py-6 flex flex-col overflow-y-hidden">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-tertiary-default">
              Template Edukasi
            </h1>
          </div>
        </div>

        <PatientInfoRow />
      </div>
      <div className="flex-1 overflow-y-auto scroll-py-32 flex flex-col gap-y-2">
        {templates.length === 0 && (
          <div className="text-grey-400 self-center">
            Belum terdapat template edukasi
          </div>
        )}
        {templates.map((item) => (
          <TemplateItem template={item} key={item.id} />
        ))}
      </div>
      <div className="grid grid-cols-12 gap-x-2 mt-2">
        <Button
          className="col-span-2"
          size="sm"
          variant="outline-danger"
          icon={<TrashIcon />}
        >
          Hapus
        </Button>
        <ButtonLink
          href={`/${encounterCode}/edukasi/template/new`}
          className="col-span-10"
          size="sm"
          icon={<TemplateIcon />}
        >
          Tambah Template Edukasi
        </ButtonLink>
      </div>
    </div>
  );
}

import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../_util";
import PatientInfoRow from "../_component/patient-info-row";
import { getEducationTemplatesForEncounterCode } from "@/dal/get-education-template-for-encounter-code";
import { handleRedirect } from "@/dal/util";
import TemplateClientPage from "./page.client";

export default async function TemplatePage({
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
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-tertiary-default">
          Template Edukasi
        </h1>
      </div>

      <PatientInfoRow className="mb-6" />
      <TemplateClientPage templates={templates} encounterCode={encounterCode} />
    </div>
  );
}

import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../_util";
import PatientInfoRow from "../_component/patient-info-row";
import { getEducationFromEncounterCode } from "@/dal/get-education-from-encounter-code";
import EducationDataClientPage from "./page.client";
import { handleRedirect } from "@/dal/util";

export default async function EducationDataPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  const encounterCode = encounterCodeFromParams(params);
  await handleRedirect(() => assertInitialStudy(encounterCode));

  const data = handleRedirect(() =>
    getEducationFromEncounterCode(encounterCode),
  );
  return (
    <div className="flex-1 px-8 py-4 flex flex-col overflow-y-hidden">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-tertiary-default">
              Data Edukasi
            </h1>
          </div>
        </div>

        <PatientInfoRow />
      </div>
      <EducationDataClientPage data={data} />
    </div>
  );
}

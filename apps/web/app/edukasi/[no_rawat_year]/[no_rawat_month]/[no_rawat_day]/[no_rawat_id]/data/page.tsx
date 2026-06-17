import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../_util";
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
    <div className="flex-1 flex flex-col overflow-y-hidden pt-6">
      <div className="flex items-center justify-between mb-4 mx-8">
        <h1 className="text-xl font-bold text-tertiary-default">
          Data Edukasi
        </h1>
      </div>

      <PatientInfoRow className={"mx-8"} />
      <EducationDataClientPage data={data} />
    </div>
  );
}

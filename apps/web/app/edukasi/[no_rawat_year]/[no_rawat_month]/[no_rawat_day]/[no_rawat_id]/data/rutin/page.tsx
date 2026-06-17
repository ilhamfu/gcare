import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../_util";
import PatientInfoRow from "../../_component/patient-info-row";
import RegularEducationForm from "./_component/form";
import { getOrAssertAuth } from "@/auth";
import { getEducationTemplatesForEncounterCode } from "@/dal/get-education-template-for-encounter-code";
import { handleRedirect } from "@/dal/util";
import { BackButton } from "../[edukasi_id]/_component/back-button";

export default async function RegularEducationPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  const encounterCode = encounterCodeFromParams(params);
  const session = await handleRedirect(async () => {
    await assertInitialStudy(encounterCode);
    return await getOrAssertAuth();
  });
  const templates = handleRedirect(() =>
    getEducationTemplatesForEncounterCode(encounterCode),
  );

  return (
    <div className="flex-1 px-8 py-6 flex flex-col overflow-y-hidden">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-xl font-bold text-tertiary-default">
              Tambah Edukasi
            </h1>
          </div>
        </div>

        <PatientInfoRow />
      </div>
      <RegularEducationForm templates={templates} user={session.user} />
    </div>
  );
}

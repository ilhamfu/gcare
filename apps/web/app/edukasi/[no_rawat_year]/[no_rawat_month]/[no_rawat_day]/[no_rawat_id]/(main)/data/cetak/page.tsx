import { handleRedirect } from "@/dal/util";
import { encounterCodeFromParams, NoRawatParams } from "../../../_util";
import { assertInitialStudy } from "@/dal/assert-initial-study";
import { getRegPeriksaOrNotFound } from "@/dal/get-reg-periksa-or-not-found";
import PrintEducationClientPage from "./page.client";
import { getVerifiedEducationFromEncounterCode } from "@/dal/get-education-from-encounter-code";

export default async function PrintEducationPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  const encounterCode = encounterCodeFromParams(params);
  const [rp, initialStudy, educations] = await handleRedirect(async () => [
    await getRegPeriksaOrNotFound(encounterCode),
    await assertInitialStudy(encounterCode),
    await getVerifiedEducationFromEncounterCode(encounterCode),
  ]);

  return (
    <PrintEducationClientPage
      rp={rp}
      initialStudy={initialStudy}
      educations={educations}
    />
  );
}

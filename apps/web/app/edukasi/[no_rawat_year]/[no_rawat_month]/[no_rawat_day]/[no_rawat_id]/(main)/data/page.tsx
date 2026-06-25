import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../_util";
import { getEducationFromEncounterCode } from "@/dal/get-education-from-encounter-code";
import EducationDataClientPage from "./page.client";
import { handleRedirect } from "@/dal/util";

export const metadata = {
  title: "Data Edukasi",
};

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
  return <EducationDataClientPage data={data} />;
}

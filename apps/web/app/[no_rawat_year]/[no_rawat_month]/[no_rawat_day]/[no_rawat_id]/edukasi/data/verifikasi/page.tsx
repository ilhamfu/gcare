import { encounterCodeFromParams, NoRawatParams } from "../../../_util";
import { getOrAssertPreVerification } from "@/dal/assert-pre-verification";
import { getUnverifiedEducationFromEncounterCode } from "@/dal/get-education-from-encounter-code";
import { handleRedirect } from "@/dal/util";
import { EducationClientPage } from "./page.client";
import { Suspense } from "react";

export default async function EducationDataPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  const encounterCode = encounterCodeFromParams(params);
  const preVerify = await handleRedirect(() =>
    getOrAssertPreVerification(encounterCode),
  );

  const education = handleRedirect(() =>
    getUnverifiedEducationFromEncounterCode(encounterCode, false),
  );

  return (
    <Suspense fallback={<div>Loading</div>}>
      <EducationClientPage preVerify={preVerify} education={education} />
    </Suspense>
  );
}

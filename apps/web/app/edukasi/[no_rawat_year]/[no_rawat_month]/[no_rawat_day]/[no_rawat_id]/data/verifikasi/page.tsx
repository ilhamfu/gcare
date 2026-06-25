import {
  encounterCodeFromParams,
  NoRawatParams,
} from "#/edukasi/[no_rawat_year]/[no_rawat_month]/[no_rawat_day]/[no_rawat_id]/_util";
import { getOrAssertPreVerification } from "@/dal/assert-pre-verification";
import { getUnverifiedEducationFromEncounterCode } from "@/dal/get-education-from-encounter-code";
import { handleRedirect } from "@/dal/util";
import { EducationClientPage } from "./page.client";
import { Suspense } from "react";
export const metadata = {
  title: "Verifikasi Edukasi",
};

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

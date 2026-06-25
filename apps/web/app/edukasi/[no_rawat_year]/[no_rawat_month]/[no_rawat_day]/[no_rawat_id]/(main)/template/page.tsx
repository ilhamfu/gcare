import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../_util";
import { getEducationTemplatesForEncounterCode } from "@/dal/get-education-template-for-encounter-code";
import { handleRedirect } from "@/dal/util";
import TemplateClientPage from "./page.client";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Template Edukasi",
};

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
    <TemplateClientPage templates={templates} encounterCode={encounterCode} />
  );
}

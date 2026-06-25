import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../../_util";
import SingleEducationForm from "./_component/form";
import { getOrAssertAuth } from "@/auth";
import { handleRedirect } from "@/dal/util";
import {
  getEducationTemplateById,
  getEducationTemplatesForEncounterCode,
} from "@/dal/get-education-template-for-encounter-code";

export const metadata = {
  title: "Tambah Edukasi",
};

export default async function SingleEducationPage({
  params: paramsPromise,
  searchParams: searchParamsPromsie,
}: {
  params: Promise<NoRawatParams>;
  searchParams: Promise<{ withTemplate?: string }>;
}) {
  const params = await paramsPromise;
  const encoutnerCode = encounterCodeFromParams(params);
  const searchParams = await searchParamsPromsie;

  const session = await handleRedirect(async () => {
    await assertInitialStudy(encoutnerCode);
    return await getOrAssertAuth();
  });
  const template = await (searchParams.withTemplate
    ? getEducationTemplateById(encoutnerCode, searchParams.withTemplate)
    : Promise.resolve(null));
  const templates = handleRedirect(() =>
    getEducationTemplatesForEncounterCode(encoutnerCode),
  );

  return (
    <SingleEducationForm
      templates={templates}
      user={session.user}
      withTemplate={template}
    />
  );
}

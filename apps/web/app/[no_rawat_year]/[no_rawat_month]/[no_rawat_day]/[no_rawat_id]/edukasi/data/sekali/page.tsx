import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../../_util";
import PatientInfoRow from "../../_component/patient-info-row";
import SingleEducationForm from "./_component/form";
import { getOrAssertAuth } from "@/auth";
import { handleRedirect } from "@/dal/util";
import { BackButton } from "../[edukasi_id]/_component/back-button";
import { getEducationTemplateById } from "@/dal/get-education-template-for-encounter-code";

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
  const tempalte = await (searchParams.withTemplate
    ? getEducationTemplateById(encoutnerCode, searchParams.withTemplate)
    : Promise.resolve(null));

  return (
    <div className="flex-1 py-6 flex flex-col overflow-y-hidden">
      <div className="mb-6 mx-8">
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
      <SingleEducationForm user={session.user} withTemplate={tempalte} />
    </div>
  );
}

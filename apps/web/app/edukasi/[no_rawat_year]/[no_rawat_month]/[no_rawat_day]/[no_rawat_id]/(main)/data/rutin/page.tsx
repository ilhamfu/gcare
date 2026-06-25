import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../../_util";
import RegularEducationForm from "./_component/form";
import { getOrAssertAuth } from "@/auth";
import { getEducationTemplatesForEncounterCode } from "@/dal/get-education-template-for-encounter-code";
import { handleRedirect } from "@/dal/util";

export const metadata = {
  title: "Tambah Edukasi Rutin",
};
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

  return <RegularEducationForm templates={templates} user={session.user} />;
}

import { getRegPeriksaOrNotFound } from "@/dal/get-reg-periksa-or-not-found";
import { encounterCodeFromParams, NoRawatParams } from "../_util";
import { handleRedirect } from "@/dal/util";
import { getOrAssertAuth } from "@/auth";

export default async function EducationPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  await handleRedirect(async () => {
    await getOrAssertAuth();
    return await getRegPeriksaOrNotFound(encounterCodeFromParams(params));
  });

  return <></>;
}

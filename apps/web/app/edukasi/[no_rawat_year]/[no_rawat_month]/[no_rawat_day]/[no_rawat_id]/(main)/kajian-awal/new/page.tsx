import { getOrAssertAuth } from "@/auth";
import InitialStudyForm from "./_component/form";
import { assertInitialStudyEmpty } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../../_util";
import { handleRedirect } from "@/dal/util";

export default async function InitialStudyPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  const { session } = await handleRedirect(async () => {
    return {
      session: await getOrAssertAuth(),
      study: await assertInitialStudyEmpty(encounterCodeFromParams(params)),
    };
  });

  return <InitialStudyForm user={session.user} />;
}

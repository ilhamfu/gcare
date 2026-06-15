import { assertInitialStudy } from "@/dal/assert-initial-study";
import { NoRawatParams } from "../../../_util";
import PatientInfoRow from "../../_component/patient-info-row";
import EducationTemplateForm from "./_component/form";
import { getOrAssertAuth } from "@/auth";

export default async function CreateTemplateEducationPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  const session = await getOrAssertAuth();
  await assertInitialStudy(
    `${params.no_rawat_year}/${params.no_rawat_month}/${params.no_rawat_day}/${params.no_rawat_id}`,
  );

  return (
    <div className="flex-1 px-8 py-6 flex flex-col overflow-y-hidden">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-tertiary-default">
              Tambah Template Edukasi
            </h1>
          </div>
        </div>
        <PatientInfoRow />
      </div>
      <EducationTemplateForm user={session.user} />
    </div>
  );
}

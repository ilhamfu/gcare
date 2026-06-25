import { assertInitialStudy } from "@/dal/assert-initial-study";
import { NoRawatParams } from "../../../_util";
import EducationTemplateForm from "./_component/form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buat Template Edukasi",
};
export default async function CreateTemplateEducationPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  await assertInitialStudy(
    `${params.no_rawat_year}/${params.no_rawat_month}/${params.no_rawat_day}/${params.no_rawat_id}`,
  );

  return <EducationTemplateForm />;
}

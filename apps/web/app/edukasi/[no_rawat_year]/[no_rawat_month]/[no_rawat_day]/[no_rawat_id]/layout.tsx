import { getRegPeriksaOrNotFound } from "@/dal/get-reg-periksa-or-not-found";
import { handleRedirect } from "@/dal/util";
import ClientEdukasiLayout from "./layout.client";
import { encounterCodeFromParams, NoRawatParams } from "./_util";
import { ReactNode } from "react";
import { EducationSidebar } from "./_component/education-sidebar";

export async function generateMetadata(props: {
  params: Promise<NoRawatParams>;
}) {
  const param = await props.params;
  const rp = await getRegPeriksaOrNotFound(encounterCodeFromParams(param));
  return {
    title: {
      template: `%s | ${rp.nm_pasien} | GCare`,
    },
  };
}

export default async function EdukasiLayout({
  children,
  params: paramsPromise,
}: {
  title: ReactNode;
  children: ReactNode;
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  const enounterCode = encounterCodeFromParams(params);

  const regPeriksa = await handleRedirect(() =>
    getRegPeriksaOrNotFound(enounterCode),
  );

  return (
    <div className="flex flex-1 overflow-hidden">
      <EducationSidebar no_rawat={regPeriksa.no_rawat} />
      <ClientEdukasiLayout regPeriksa={regPeriksa}>
        {children}
      </ClientEdukasiLayout>
    </div>
  );
}

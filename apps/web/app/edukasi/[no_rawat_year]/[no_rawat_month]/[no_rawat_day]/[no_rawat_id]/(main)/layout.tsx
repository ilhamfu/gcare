import { ReactNode } from "react";
import PatientInfoRow from "../_component/patient-info-row";

export default async function EdukasiLayout({
  children,
  title,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex-1 pt-6 pb-2 flex flex-col overflow-y-auto">
      {title}
      <PatientInfoRow className="px-8 mb-4" />
      {children}
    </div>
  );
}

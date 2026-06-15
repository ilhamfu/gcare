"use client";
import { GetRegPeriksaByNoRawatResult } from "@repo/khanza-dto";
import { createContext, useContext } from "react";

const RegPeriksaContext = createContext<GetRegPeriksaByNoRawatResult | null>(
  null,
);

export function useRegPeriksa() {
  const context = useContext(RegPeriksaContext);
  if (!context) throw new Error("RegPeriksaContext is not set");
  return context;
}

export default function ClientEdukasiLayout({
  children,
  regPeriksa,
}: {
  regPeriksa: GetRegPeriksaByNoRawatResult;
  children: React.ReactNode;
}) {
  return (
    <RegPeriksaContext.Provider value={regPeriksa}>
      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
    </RegPeriksaContext.Provider>
  );
}

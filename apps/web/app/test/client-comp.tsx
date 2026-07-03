"use client";
import EducationDocument from "@/pdf/document/education";
import { PDFViewer } from "@react-pdf/renderer";

export default function ClientComp() {
  return (
    <PDFViewer style={{ height: "100dvh", width: "100dvw" }}>
      <EducationDocument></EducationDocument>
    </PDFViewer>
  );
}

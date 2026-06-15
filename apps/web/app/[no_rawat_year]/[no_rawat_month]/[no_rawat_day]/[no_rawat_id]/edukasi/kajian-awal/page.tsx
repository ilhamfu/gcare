import { assertInitialStudy } from "@/dal/assert-initial-study";
import { encounterCodeFromParams, NoRawatParams } from "../../_util";
import { handleRedirect } from "@/dal/util";
import PatientInfoRow from "../_component/patient-info-row";
import {
  MAPPING_EDUCATION,
  MAPPING_LITERATURE,
  MAPPING_LIVING_WITH,
  MAPPING_METHOD,
  MAPPING_RECIPIENT,
  MAPPING_RELIGION,
} from "../_util/mapping";

export default async function InitialStudyPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams>;
}) {
  const params = await paramsPromise;
  const initialStudy = await handleRedirect(() =>
    assertInitialStudy(encounterCodeFromParams(params)),
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 px-8 py-6 overflow-y-auto">
        <div className="flex items-center gap-3 mb-5">
          <h2 className="text-xl font-bold text-tertiary-default">
            Kajian Kebutuhan Edukasi
          </h2>
        </div>

        <PatientInfoRow />

        {/* Topik & Detail */}
        <p className="text-base font-bold text-tertiary-default mb-4 mt-6">
          Ketersediaan Menerima Edukasi
        </p>
        <div className="grid grid-cols-12 gap-x-8 gap-y-4 mb-4">
          <div className="col-span-1">
            <p className="text-sm text-grey-400">Kesediaan</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {initialStudy.acceptance_accept ? "Bersedia" : "Tidak Bersedia"}
            </p>
          </div>
          {!initialStudy.acceptance_accept && (
            <div className="col-span-3">
              <p className="text-sm text-grey-400">Alasan Penolakan</p>
              <p className="text-sm font-semibold text-tertiary-default">
                {initialStudy.acceptance_rejection_reason}
              </p>
            </div>
          )}
          <div className="col-[1/span_3]">
            <p className="text-sm text-grey-400">Penerima Eduaksi</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {initialStudy.recipient_recipient === "other"
                ? initialStudy.recipient_other_recipient
                : MAPPING_RECIPIENT[initialStudy.recipient_recipient]}
            </p>
          </div>
          {initialStudy.recipient_recipient !== "only-patient" && (
            <div className="col-span-3">
              <p className="text-sm text-grey-400">Nama Penerima Edukasi</p>
              <p className="text-sm font-semibold text-tertiary-default">
                {initialStudy.recipient_recipient_name}
              </p>
            </div>
          )}
          <div className="col-span-3">
            <p className="text-sm text-grey-400">Metode Edukasi</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {initialStudy.method_value === "other"
                ? initialStudy.method_other
                : MAPPING_METHOD[initialStudy.method_value]}
            </p>
          </div>
        </div>
        <p className="text-base font-bold text-tertiary-default mb-4 mt-6">
          Tingkat Pendidikan
        </p>
        <div className="grid grid-cols-12 gap-x-8 gap-y-4 mb-4">
          <div className="col-span-3">
            <p className="text-sm text-grey-400">Tingkat Pendidikan</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {initialStudy.education_value === "other"
                ? initialStudy.education_other
                : MAPPING_EDUCATION[initialStudy.education_value]}
            </p>
          </div>
          <div className="col-span-3">
            <p className="text-sm text-grey-400">Kemampuan Baca Tulis</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {MAPPING_LITERATURE[initialStudy.literature]}
            </p>
          </div>
        </div>
        <p className="text-base font-bold text-tertiary-default mb-4 mt-6">
          Kemampuan Bahasa
        </p>
        <div className="grid grid-cols-12 gap-x-8 gap-y-4 mb-4">
          <div className="col-span-3">
            <p className="text-sm text-grey-400">Bahasa Utama</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {initialStudy.language_main === "main"
                ? "Indonesia"
                : initialStudy.language_other}
            </p>
          </div>
          <div className="col-[1/span_3]">
            <p className="text-sm text-grey-400">Penerjemah</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {initialStudy.need_translator ? "Tidak Perlu" : "Perlu"}
            </p>
          </div>
          <div className="col-span-3">
            <p className="text-sm text-grey-400">Gangguan Bahasa Isyarat</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {initialStudy.need_translator ? "Tidak" : "Ya"}
            </p>
          </div>
        </div>
        <p className="text-base font-bold text-tertiary-default mb-4 mt-6">
          Tempat Tinggal
        </p>
        <div className="grid grid-cols-12 gap-x-8 gap-y-4 mb-4">
          <div className="col-span-3">
            <p className="text-sm text-grey-400">Tinggal Bersama</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {MAPPING_LIVING_WITH[initialStudy.living_with]}
            </p>
          </div>
        </div>
        <p className="text-base font-bold text-tertiary-default mb-4 mt-6">
          Nilai-Nilai dan Pilihan Pasien
        </p>
        <div className="grid grid-cols-12 gap-x-8 gap-y-4 mb-4">
          <div className="col-span-3">
            <p className="text-sm text-grey-400">Agama</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {initialStudy.religion_value === "other"
                ? initialStudy.religion_other
                : MAPPING_RELIGION[initialStudy.religion_value]}
            </p>
          </div>
          <div className="col-span-full">
            <p className="text-sm text-grey-400">
              Pertimbangan budaya atau nilai-nilai kepercayaan dalam perawatan.
              Jelaskan
            </p>
            <p className="text-sm font-semibold text-tertiary-default">
              {initialStudy.believe_value === ""
                ? "-"
                : initialStudy.believe_value}
            </p>
          </div>
        </div>

        <p className="text-base font-bold text-tertiary-default mb-4 mt-6">
          Hambatan
        </p>

        <div className="">
          <p className="text-sm text-grey-400">Hambatan</p>
          <div className="text-sm font-semibold text-tertiary-default">
            {(initialStudy.challange_value?.length ?? 0) === 0 &&
              initialStudy.challange_other === "" && (
                <p className="text-sm font-semibold text-tertiary-default">
                  Tidak Ada Hambatan
                </p>
              )}

            {(initialStudy.challange_value?.length ?? 0) > 0 &&
              initialStudy.challange_other != "" && (
                <div>
                  <p className="text-sm">Daftar Hambatan</p>
                  <ul className="grid grid-cols-12 gap-x-8 gap-y-4 mb-4">
                    {initialStudy.challange_value?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                    {initialStudy.challange_other !== "" && (
                      <li>{initialStudy.challange_other}</li>
                    )}
                  </ul>
                </div>
              )}
          </div>
        </div>
        <p className="text-base font-bold text-tertiary-default mb-4 mt-6">
          Kebutuhan Edukasi
        </p>
        <div className="">
          <p className="text-sm text-grey-400">Kebutuhan Edukasi</p>
          <div className="text-sm font-semibold text-tertiary-default">
            {(initialStudy.care_value?.length ?? 0) === 0 &&
              initialStudy.care_other === "" && (
                <p className="text-sm font-semibold text-tertiary-default">
                  Tidak Ada Kebutuhan Edukasi
                </p>
              )}

            {(initialStudy.care_value?.length ?? 0) > 0 &&
              initialStudy.care_other != "" && (
                <div>
                  <p className="text-sm">Daftar Hambatan</p>
                  <ul className="grid grid-cols-12 gap-x-8 gap-y-4 mb-4">
                    {initialStudy.care_value?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                    {initialStudy.care_other !== "" && (
                      <li>{initialStudy.care_other}</li>
                    )}
                  </ul>
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}

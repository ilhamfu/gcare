import { getEducationsByIdOrNotFound } from "@/dal/get-educetion-by-id-or-not-found";
import { encounterCodeFromParams, NoRawatParams } from "../../../_util";
import { Button } from "@repo/ui";
import PatientInfoRow from "../../_component/patient-info-row";
import { BackButton } from "./_component/back-button";
import {
  MAPPING_CHALLENGES,
  MAPPING_MEDIA,
  MAPPING_METHOD,
  MAPPING_TOPIC,
} from "../../_util/mapping";
import { cn } from "@repo/ui/utils/cn";

export default async function EducationDetailPage({
  params: paramsPromise,
}: {
  params: Promise<NoRawatParams & { edukasi_id: string }>;
}) {
  const params = await paramsPromise;

  const data = await getEducationsByIdOrNotFound(
    encounterCodeFromParams(params),
    params.edukasi_id,
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 px-8 py-6 overflow-y-auto">
        <div className="flex items-center gap-3 mb-5">
          <BackButton />
          <h2 className="text-xl font-bold text-tertiary-default">Edukasi</h2>
          <span
            className={cn(
              "px-3 py-1 rounded-full text-xs font-bold text-white",
              data.verification ? "bg-gray-700" : " bg-alert-warning",
            )}
          >
            {data.verification ? "Sudah Diverifikasi" : "Belum Diverifikasi"}
          </span>
        </div>

        <PatientInfoRow />

        {/* Topik & Detail */}
        <p className="text-base font-bold text-tertiary-default mb-4 mt-6">
          Topik & Detail Edukasi
        </p>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-4">
          <div>
            <p className="text-sm text-grey-400">Topik Edukasi</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {data.topic_value === "other"
                ? data.topic_other
                : MAPPING_TOPIC[data.topic_value]}
            </p>
          </div>
          <div>
            <p className="text-sm text-grey-400">Tanggal & Jam</p>
            <p className="text-sm font-semibold text-tertiary-default">
              Ini Jam
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <p className="text-sm text-grey-400">Metode</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {data.method_value !== "other"
                ? MAPPING_METHOD[data.method_value]
                : data.method_other}
            </p>
          </div>
          <div>
            <p className="text-sm text-grey-400">Media Edukasi</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {data.media_value !== "other"
                ? MAPPING_MEDIA[data.media_value]
                : data.media_other}
            </p>
          </div>
          <div>
            <p className="text-sm text-grey-400">Kode Media</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {data.media_code !== "" ? data.media_code : "-"}
            </p>
          </div>
        </div>
        <div className="mb-4">
          <p className="text-sm text-grey-400">Keterangan/ Catatan</p>
          <p className="text-sm text-grey-600 leading-relaxed mt-1">
            {data.detail === "" ? "-" : data.detail}
          </p>
        </div>

        <div className="border-t border-grey-100 my-5" />

        {/* Hambatan & Evaluasi */}
        <p className="text-base font-bold text-tertiary-default mb-4">
          Hambatan & Evaluasi
        </p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-grey-400">Hambatan</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {data.challange_value.length > 0 || data.challange_other !== ""
                ? "Ada"
                : " Tidak Ada"}
            </p>
          </div>
          <div>
            <p className="text-sm text-grey-400">Evaluasi</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {data.evaluation ? "Sudah Mengerti" : "Belum Mengerti"}
            </p>
          </div>
        </div>
        {data.challange_value.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-grey-400 mb-2">Daftar Hambatan</p>
            <div className="grid grid-cols-3 gap-2">
              <ul className="space-y-1 grid grid-cols-2 gap-x-8">
                {data.challange_value.map((h) => (
                  <li
                    key={h}
                    className="text-sm text-tertiary-default flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary-default shrink-0" />

                    {MAPPING_CHALLENGES[h]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="border-t border-grey-100 my-5" />
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-grey-400">Edukator</p>
            <p className="text-sm font-semibold text-tertiary-default">
              {data.educator.khanza_employee_id} - {data.educator.name}
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-grey-100 px-8 py-4 flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <Button
            size="md"
            variant="outline-danger"
            icon={
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                />
              </svg>
            }
          >
            Hapus
          </Button>
        </div>
      </footer>
    </div>
  );
}

import { getAllRegPeriksa } from "@/dal/get-reg-periksa";
import EducationPageFilter from "./_component/filter";
import Link from "next/link";
import { getKhanzaLocation } from "@/dal/get-khanza-location";
import dayjs from "dayjs";

export default async function EducationHomePage({
  searchParams: searchParamsPromise,
}: {
  searchParams: Promise<{
    q?: string;
    lokasi?: string;
    date_from?: string;
    date_to?: string;
  }>;
}) {
  const searchParams = await searchParamsPromise;
  const kz_location = getKhanzaLocation();
  const data = await getAllRegPeriksa({
    search_query: searchParams.q,
    poli_bangsal: searchParams.lokasi,
    date_from: searchParams.date_from ?? dayjs().format("YYYY-MM-DD"),
    date_to: searchParams.date_to ?? dayjs().format("YYYY-MM-DD"),
  });
  return (
    <div className="flex flex-col gap-y-2 overflow-y-hidden py-2">
      <EducationPageFilter kz_location={kz_location} />
      <ul className="flex-1 flex flex-col gap-y-2 px-2 overflow-y-auto">
        {data.rows.map((item) => (
          <li key={`${item.no_rawat}-${item.tgl_masuk}-${item.jam_masuk}`}>
            <Link
              href={`/edukasi/${item.no_rawat}/data`}
              className="border border-black/10 rounded-2xl block"
            >
              <div className="flex rounded-t-2xl justify-between bg-secondary-light">
                <span className="text-sm self-center ml-4">
                  {item.no_rawat}
                </span>
                <div className="bg-secondary-default px-5 py-2 rounded-t-2xl text-base text-white font-bold">
                  {item.no_reg}
                </div>
              </div>
              <div className="flex px-4 py-3 justify-between">
                <div className="flex flex-col">
                  <div className="text-sm">{item.no_rkm_medis}</div>
                  <div className="text-base font-bold text-tertiary-default">
                    {item.nm_pasien}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-sm">
                    {item.kd_kamar && `${item.kd_kamar} - `}
                    {item.nm_poli}
                  </span>
                  <span>{item.nm_dokter}</span>
                </div>
              </div>
              <div className="flex px-4 mb-2">
                <div className="rounded-full px-3 py-0.5 text-2xs font-bold bg-tertiary-default text-white">
                  {item.stts}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

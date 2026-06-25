import "server-only";
import { KHANZA_DB_URI } from "@/config";
import { KhanzaDTO } from "@repo/khanza-dto";

const khanza = new KhanzaDTO(KHANZA_DB_URI);

export async function getRegPeriksaByNoRawat(no_rawat: string) {
  return await khanza.getRegPeriksaByNoRawat(no_rawat);
}
export async function getAllRegPeriksaDto(
  params: {
    date_from?: string;
    date_to?: string;
    poli_bangsal?: string;
    search_query?: string;
  } = {},
) {
  return await khanza.getAllRegPeriksa(params);
}

export async function getAllPoliklinikDto() {
  return await khanza.getAllPoliklinik();
}
export async function getAllBangsalDto() {
  return await khanza.getAllBangsal();
}

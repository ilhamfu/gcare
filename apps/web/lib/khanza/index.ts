import "server-only";
import { KHANZA_DB_URI } from "@/config";
import { KhanzaDTO } from "@repo/khanza-dto";

const khanza = new KhanzaDTO(KHANZA_DB_URI);

export async function getRegPeriksaByNoRawat(no_rawat: string) {
  return await khanza.getRegPeriksaByNoRawat(no_rawat);
}

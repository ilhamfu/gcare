import {
  DummyDriver,
  InferResult,
  Kysely,
  MysqlAdapter,
  MysqlIntrospector,
  MysqlQueryCompiler,
} from "kysely";
import { Database } from "./types.js";

const dummyDb = new Kysely<Database>({
  dialect: {
    createAdapter: () => new MysqlAdapter(),
    createDriver: () => new DummyDriver(),
    createIntrospector: (db) => new MysqlIntrospector(db),
    createQueryCompiler: () => new MysqlQueryCompiler(),
  },
});

export const GetRegPeriksaByNoRawatQuery = dummyDb
  .selectFrom("reg_periksa as rp")
  .innerJoin("dokter as d", "d.kd_dokter", "rp.kd_dokter")
  .innerJoin("poliklinik as p", "p.kd_poli", "rp.kd_poli")
  .innerJoin("pasien as pas", "pas.no_rkm_medis", "rp.no_rkm_medis")
  .select([
    "rp.no_rawat",
    "rp.no_rkm_medis",
    "pas.tgl_lahir",
    "pas.no_ktp",
    "pas.nm_pasien",
    "pas.jk",
    "d.nm_dokter",
    "d.kd_dokter",
    "p.kd_poli",
    "p.nm_poli",
  ]);

export const GetAllRegPeriksaQuery = dummyDb
  .selectFrom("reg_periksa as rp")
  .innerJoin("dokter as d", "d.kd_dokter", "rp.kd_dokter")
  .innerJoin("poliklinik as p", "p.kd_poli", "rp.kd_poli")
  .innerJoin("pasien as pas", "pas.no_rkm_medis", "rp.no_rkm_medis")
  .leftJoin("kamar_inap as ki", "rp.no_rawat", "ki.no_rawat")
  .leftJoin("kamar as ka", "ka.kd_kamar", "ki.kd_kamar")
  .select([
    "rp.no_reg",
    "rp.no_rawat",
    "rp.no_rkm_medis",
    "rp.stts",
    "pas.nm_pasien",
    "pas.jk",
    "d.nm_dokter",
    "d.kd_dokter",
    "p.kd_poli",
    "p.nm_poli",
    "ki.kd_kamar",
    "ki.tgl_masuk",
    "ki.jam_masuk",
  ]);

export const GetAllPoliklinikQuery = dummyDb
  .selectFrom("poliklinik")
  .select(["kd_poli", "nm_poli"]);
export const GetAllBangsalQuery = dummyDb
  .selectFrom("bangsal")
  .select(["kd_bangsal", "nm_bangsal"]);

export type GetRegPeriksaByNoRawatResult = InferResult<
  typeof GetRegPeriksaByNoRawatQuery
>[number];

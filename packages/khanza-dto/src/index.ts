import { Database } from "./types.js";
import { createPool } from "mysql2";
import { Expression, Kysely, MysqlDialect, SqlBool } from "kysely";
import {
  GetAllBangsalQuery,
  GetAllPoliklinikQuery,
  GetAllRegPeriksaQuery,
  GetRegPeriksaByNoRawatQuery,
} from "./dummy.js";

export type * from "./dummy.ts";

export class KhanzaDTO {
  #db: Kysely<Database>;
  constructor(database_url: string) {
    const dialect = new MysqlDialect({
      pool: createPool({ uri: database_url, connectTimeout: 20_000 }),
    });
    this.#db = new Kysely<Database>({ dialect });
  }

  public async getAllPoliklinik() {
    const data = await this.#db
      .executeQuery(
        GetAllPoliklinikQuery.orderBy("nm_poli", "asc").where(
          "status",
          "=",
          "1",
        ),
      )
      .then((result) => result.rows);
    return data;
  }
  public async getAllBangsal() {
    const data = await this.#db
      .executeQuery(
        GetAllBangsalQuery.orderBy("nm_bangsal", "asc").where(
          "status",
          "=",
          "1",
        ),
      )
      .then((result) => result.rows);
    return data;
  }

  public async getRegPeriksaByNoRawat(no_rawat: string) {
    const data = await this.#db
      .executeQuery(
        GetRegPeriksaByNoRawatQuery.where("rp.no_rawat", "=", no_rawat).limit(
          1,
        ),
      )
      .then((result) => result.rows.at(0));

    return data ?? null;
  }
  public async getAllRegPeriksa(filter: {
    date_from?: string;
    date_to?: string;
    poli_bangsal?: string;
    search_query?: string;
  }) {
    const data = await this.#db.executeQuery(
      GetAllRegPeriksaQuery.where((eb) => {
        const main: Expression<SqlBool>[] = [];

        const ors: Expression<SqlBool>[] = [];
        const registrationConditions: Expression<SqlBool>[] = [];
        if (filter.date_from) {
          registrationConditions.push(
            eb(
              "rp.tgl_registrasi",
              ">=",
              new Date(`${filter.date_from} 00:00`),
            ),
          );
        }
        if (filter.date_to) {
          registrationConditions.push(
            eb("rp.tgl_registrasi", "<=", new Date(`${filter.date_to} 00:00`)),
          );
        } else {
          registrationConditions.push(
            eb("rp.tgl_registrasi", "<=", new Date()),
          );
        }
        if (filter.poli_bangsal) {
          registrationConditions.push(
            eb("rp.kd_poli", "=", filter.poli_bangsal),
          );
        }
        ors.push(eb.and(registrationConditions));

        const inpatientConditions: Expression<SqlBool>[] = [
          eb("ki.no_rawat", "is not", null),
        ];
        if (filter.date_from) {
          inpatientConditions.push(eb("ki.tgl_masuk", ">=", filter.date_from));
        }
        if (filter.date_to) {
          inpatientConditions.push(eb("ki.tgl_masuk", "<=", filter.date_to));
        }
        if (filter.poli_bangsal) {
          inpatientConditions.push(
            eb("ka.kd_bangsal", "=", filter.poli_bangsal),
          );
        }
        ors.push(eb.and(inpatientConditions));

        if (filter.search_query) {
          main.push(
            eb("rp.no_rawat", "like", `%${filter.search_query}%`)
              .or("rp.no_rkm_medis", "like", `%${filter.search_query}%`)
              .or("pas.nm_pasien", "like", `%${filter.search_query}%`),
          );
        }

        main.push(eb.or(ors));

        const res = eb.and(main);
        return res;
      })
        .limit(100)
        .orderBy((eb) => {
          return eb
            .case()
            .when("ki.no_rawat", "is not", null)
            .then(eb.ref("ki.tgl_masuk"))
            .else(eb.ref("rp.tgl_registrasi"))
            .end();
        }, "desc"),
    );
    return data;
  }
}

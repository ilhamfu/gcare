import { Database } from "./types.js";
import { createPool } from "mysql2";
import { Kysely, MysqlDialect } from "kysely";
import { GetRegPeriksaByNoRawatQuery } from "./dummy.js";

export type * from "./dummy.ts";

export class KhanzaDTO {
  #db: Kysely<Database>;
  constructor(database_url: string) {
    const dialect = new MysqlDialect({
      pool: createPool({ uri: database_url, connectTimeout: 20_000 }),
    });
    this.#db = new Kysely<Database>({ dialect });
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
}

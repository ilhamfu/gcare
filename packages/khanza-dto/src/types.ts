export type Database = {
  reg_periksa: RegPeriksaSchema;
  pasien: PasienSchema;
  dokter: DokterSchema;
  poliklinik: PoliSchema;
};

export type RegPeriksaSchema = {
  no_reg: string;
  no_rawat: string;
  tgl_registrasi: string;
  jam_reg: string;
  kd_dokter: string;
  no_rkm_medis: string;
  kd_poli: string;
  stts: string;
};

export type PasienSchema = {
  no_rkm_medis: string;
  nm_pasien: string | null;
  jk: string | null;
};

export type DokterSchema = {
  kd_dokter: string;
  nm_dokter: string | null;
};

export type PoliSchema = {
  kd_poli: string;
  nm_poli: string | null;
};

export type Database = {
  reg_periksa: RegPeriksaSchema;
  pasien: PasienSchema;
  dokter: DokterSchema;
  poliklinik: PoliSchema;
  kamar_inap: KamarInapSchema;
  kamar: KamarSchema;
  bangsal: BangsalSchema;
};

export type RegPeriksaSchema = {
  no_reg: string;
  no_rawat: string;
  tgl_registrasi: Date;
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
  tgl_lahir: string | null;
  no_ktp: string | null;
};

export type DokterSchema = {
  kd_dokter: string;
  nm_dokter: string | null;
};

export type PoliSchema = {
  kd_poli: string;
  nm_poli: string | null;
  status: string;
};

export type KamarInapSchema = {
  no_rawat: string;
  kd_kamar: string;
  tgl_masuk: string;
  jam_masuk: string;
  tgl_keluar: string;
  jam_keluar: string;
};

export type KamarSchema = {
  kd_kamar: string;
  kd_bangsal: string;
  kelas: string;
};
export type BangsalSchema = {
  kd_bangsal: string;
  nm_bangsal: string;
  status: string;
};
export type DpjpRanapSchema = {
  no_rawat: string;
  kd_dokter: string;
};

export type NoRawatParams = {
  no_rawat_year: string;
  no_rawat_day: string;
  no_rawat_month: string;
  no_rawat_id: string;
};

export const encounterCodeFromParams = (params: NoRawatParams) =>
  `${params.no_rawat_year}/${params.no_rawat_month}/${params.no_rawat_day}/${params.no_rawat_id}`;

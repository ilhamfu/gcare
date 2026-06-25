export type EducationItemType = {
  id: string;
  education_at: Date;
  encounter_code: string;
  acceptance_accept: boolean;
  acceptance_rejection_reason: string | null;
  recipient_recipient: string;
  recipient_recipient_name: string | null;
  recipient_other_recipient: string | null;
  method_value: string;
  method_other: string | null;
  media_value: string;
  media_other: string | null;
  media_code: string | null;
  detail: string | null;
  evaluation: boolean;
  topic_value: string;
  topic_other: string | null;
  challange_value: string[];
  challange_other: string | null;
  verification: {
    proof: string;
    signer_relation: string;
    signer_name: string | null;
    signer_other_relation: string | null;
  } | null;
  educator: {
    id: string;
    name: string;
  };
};
export type Template = {
  id: string;
  name: string;
  method_value: string;
  method_other: string | null;
  media_value: string;
  media_other: string | null;
  media_code: string | null;
  detail: string | null;
  topic_value: string;
  topic_other: string | null;
};

export const MAPPING_TOPIK: Record<string, string> = {
  medic_care: "Asuhan Medis",
  nursing_care: "Asuhan Keperawatan",
  treatment: "Pengobatan",
  pain_management: "Manajemen Nyeri",
  nutrition: "Asuhan Gizi",
  registration: "Pendaftaran & Admisi",
  rehabilitation: "Rehabilitasi",
  medical_equipment_usage: "Pengguanaan Alat Medis",
  hand_hygyne: "Hand Hygyne",
  spirtial: "Rohani",
  procedure: "Prosedur & Perawatan",
};

import { redirect } from "next/navigation";

export class RedirectableError extends Error {
  get redirect_to(): string {
    throw new Error("getter `redirect_to` must be implemented by child class");
  }
  redirect() {
    redirect(this.redirect_to);
  }
}

export class InitialStudyNotFoundError extends RedirectableError {
  encounter_code: string;
  constructor(encounter_code: string) {
    super(`Kajian Awal untuk pemeriksaan '${encounter_code}' belum di isi`);
    this.encounter_code = encounter_code;
  }

  get redirect_to() {
    return `/edukasi/${this.encounter_code}/kajian-awal/new`;
  }
}

export class InitialStudyAlreadExistsError extends RedirectableError {
  encounter_code: string;
  constructor(encounter_code: string) {
    super(`Kajian Awal untuk pemeriksaan '${encounter_code}' sudah di isi`);
    this.encounter_code = encounter_code;
  }

  get redirect_to() {
    return `/edukasi/${this.encounter_code}/kajian-awal`;
  }
}

export class PreVerificationNotFound extends RedirectableError {
  encounter_code: string;
  constructor(encounter_code: string) {
    super("Pre Verifikasi belum ditemukan");
    this.encounter_code = encounter_code;
  }

  get redirect_to() {
    return `/edukasi/${this.encounter_code}/data`;
  }
}

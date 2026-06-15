import { RedirectableError } from "@/dal/error";

export enum InvalidSessionCookieReason {
  CookieNotFound,
  InvalidFormat,
  HashMistmatch,
  SessionNotFOund,
}
export class InvalidSessionCookieValueError extends Error {
  reason: InvalidSessionCookieReason;
  constructor(reason: InvalidSessionCookieReason) {
    super(`Session Cookie is invalid : ${reason}`);
    this.reason = reason;
    this.name = this.constructor.name;
  }
}

export class UnauthenticatedError extends RedirectableError {
  success_to: string | null;

  constructor(success_to: string | null) {
    super(`Session is unauthenticated, redirecting to login`);
    this.success_to = success_to;
    this.name = this.constructor.name;
  }

  get redirect_to() {
    const param = new URLSearchParams();
    if (this.success_to) {
      param.set("success_to", this.success_to);
    }
    return "/auth/login?" + param;
  }
}

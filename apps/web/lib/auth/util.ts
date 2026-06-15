import { z } from "zod/v4";
import {
  InvalidSessionCookieReason,
  InvalidSessionCookieValueError,
} from "./error";
import { createHmac, timingSafeEqual } from "crypto";
import { APP_SECRET } from "@/config";
const SEPARATOR = ".";

export const UserInfoParser = z.object({
  sub: z.string(),
  resource_access: z
    .object({
      "gcare-education": z.object({ roles: z.array(z.string()) }),
    })
    .catchall(z.object({ roles: z.string().array() })),
  email_verified: z.boolean(),
  name: z.string(),
  preferred_username: z.string(),
  given_name: z.string(),
  khanza: z.object({ employee_id: z.string() }).nullish(),
  family_name: z.string(),
  email: z.string(),
});
export type UserInfoType = z.infer<typeof UserInfoParser>;
export function unsignSessionId(signed: string) {
  const [id, hash] = signed.split(".");

  if (!id || !hash)
    throw new InvalidSessionCookieValueError(
      InvalidSessionCookieReason.InvalidFormat,
    );

  const expected = signSessionId(id);

  const a = Buffer.from(signed);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b))
    throw new InvalidSessionCookieValueError(
      InvalidSessionCookieReason.SessionNotFOund,
    );

  return id;
}

export function signSessionId(sessionId: string) {
  const key = createHmac("sha256", APP_SECRET).update(sessionId).digest("hex");
  return `${sessionId}${SEPARATOR}${key}`;
}

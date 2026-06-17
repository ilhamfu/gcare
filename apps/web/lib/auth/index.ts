"use server";
import {
  KEYCLOAK_CLIENT_ID,
  KEYCLOAK_REALMS,
  KEYCLOAK_SECRET,
  SESSION_COOKIE_NAME,
} from "@/config";
import { db } from "@/db";
import {
  FlashSessionPayload,
  SessionPayload,
  sessionSchema,
} from "@/db/schema";
import { randomBytes } from "crypto";
import { cookies, headers } from "next/headers";
import {
  allowInsecureRequests,
  discovery,
  tokenIntrospection,
} from "openid-client";
import { cache } from "react";
import { signSessionId, unsignSessionId } from "./util";
import { getSession } from "@/db/dto/get-session";
import { UnauthenticatedError } from "./error";
import { updateSessionUser } from "@/db/dto/update-session-user";

export const getAuthConfig = cache(async function () {
  return discovery(
    new URL(KEYCLOAK_REALMS),
    KEYCLOAK_CLIENT_ID,
    KEYCLOAK_SECRET,
    undefined,
    {
      execute: [allowInsecureRequests],
    },
  );
});

export interface User {}
export interface AuthChallange {
  state: string;
  nonce: string;
  codeVerifier: string;
}
export interface SessionValue {
  id: string;
  user: {
    id: string;
    name: string;
    subject: string;
    khanza_employee_id: string | null;
  } | null;
  flash: FlashSessionPayload | null;
  payload: SessionPayload | null;
  auth_token: {
    refresh_token?: string;
    access_token: string;
  } | null;
}

export const getSessionCookie = cache(async function () {
  const jar = await cookies();
  const sessionCookie = jar.get(SESSION_COOKIE_NAME);

  if (!sessionCookie || !sessionCookie.value) return null;

  const unsignedSessionId = unsignSessionId(sessionCookie.value);
  const session = await getSession(unsignedSessionId);

  if (!session) return null;
  const auth_token = session.auth_token;
  if (!auth_token) return { ...session, user: null };
  const refresh_token = auth_token.refresh_token;
  if (!refresh_token) return { ...session, user: null };

  const result = await getAuthConfig().then((config) =>
    tokenIntrospection(config, refresh_token, {
      token_type_hint: "refresh_token",
    }),
  );

  return { ...session, user: result.active ? session.user : null };
});

export async function getOrSetSessionCookie() {
  const jar = await cookies();
  const cookie = await getSessionCookie();

  if (cookie) return cookie;

  const newSession = await createSession();

  jar.set(SESSION_COOKIE_NAME, signSessionId(newSession.id), {
    maxAge: 24 * 3600 * 1000,
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });

  return newSession.value;
}

export async function createSession() {
  const newSessionId = randomBytes(16).toString("hex");

  const createdSession = await db.transaction(async (tx) => {
    const createdId = (
      await tx
        .insert(sessionSchema)
        .values({
          id: newSessionId,
          payload: {},
          user_id: null,
          auth_token: null,
        })
        .returning({ id: sessionSchema.id })
    )[0];
    if (!createdId) throw new Error("created id cannot be null");
    const session = await tx.query.sessionSchema.findFirst({
      columns: {
        id: true,
        payload: true,
        auth_token: true,
        flash: true,
      },
      where: { id: createdId.id },
      with: {
        user: {
          columns: {
            id: true,
            name: true,
            subject: true,
            khanza_employee_id: true,
          },
        },
      },
    });
    if (!session) throw new Error("session is not possible to be null");
    return session;
  });
  return {
    id: newSessionId,
    value: createdSession,
  };
}

export async function getOrAssertAuth(): Promise<
  SessionValue & { user: NonNullable<SessionValue["user"]> }
> {
  const session = await getSessionCookie();
  if (session && session.user) {
    const user = session.user;
    return { ...session, user };
  }

  const headerss = await headers();
  throw new UnauthenticatedError(headerss.get("X-Current-Path"));
}

export async function logout() {
  const session = await getSessionCookie();
  if (session && session.user) {
    await updateSessionUser(session.id, null, null);
  }
}

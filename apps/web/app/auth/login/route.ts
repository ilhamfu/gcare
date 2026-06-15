import {
  AuthChallange as AuthChallenge,
  getAuthConfig,
  getOrSetSessionCookie,
} from "@/auth";
import { signSessionId } from "@/auth/util";
import { KEYCLOACK_REDIRECT_URL, SESSION_COOKIE_NAME } from "@/config";
import updateSessionPayload from "@/db/dto/update-session-payload";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";
import {
  randomState,
  randomNonce,
  randomPKCECodeVerifier,
  calculatePKCECodeChallenge,
  buildAuthorizationUrl,
} from "openid-client";

export async function GET(_request: NextRequest) {
  const jar = await cookies();
  const params = _request.nextUrl.searchParams;
  const success_to = params.get("success_to");

  let session = await getOrSetSessionCookie();

  if (session.user) throw redirect("/");

  let challenge: AuthChallenge;
  if (session.payload?.challenge) {
    challenge = session.payload?.challenge;
  } else {
    challenge = {
      state: randomState(),
      nonce: randomNonce(),
      codeVerifier: randomPKCECodeVerifier(),
    };

    updateSessionPayload(session.id, {
      ...session.payload,
      challenge,
      onSuccessRedirect: success_to ? success_to : undefined,
    });

    jar.set(SESSION_COOKIE_NAME, signSessionId(session.id), {
      maxAge: 5 * 60 * 1000,
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
  }

  const codeChallange = await calculatePKCECodeChallenge(
    challenge.codeVerifier,
  );

  const authUrl = buildAuthorizationUrl(await getAuthConfig(), {
    redirect_uri: KEYCLOACK_REDIRECT_URL,
    scope: "openid profile email offline_access roles",
    state: challenge.state,
    nonce: challenge.nonce,
    code_challenge: codeChallange,
    code_challenge_method: "S256",
  });

  const response = NextResponse.redirect(authUrl.toString());
  return response;
}

export async function POST(_request: Request) {}

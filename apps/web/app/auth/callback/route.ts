import { getAuthConfig, getOrSetSessionCookie } from "@/auth";
import { UserInfoParser } from "@/auth/util";
import { KEYCLOACK_REDIRECT_URL } from "@/config";
import updateSessionPayload from "@/db/dto/update-session-payload";
import { updateSessionUser } from "@/db/dto/update-session-user";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";
import { authorizationCodeGrant, fetchUserInfo } from "openid-client";

export async function GET(request: NextRequest) {
  const session = await getOrSetSessionCookie();

  if (session.user) throw redirect("/");

  if (!session.payload?.challenge)
    return NextResponse.json({ message: "no challange" }, { status: 400 });

  const params = request.nextUrl.searchParams;
  const callbackUrl = new URL(KEYCLOACK_REDIRECT_URL);
  for (const [k, v] of params.entries()) {
    callbackUrl.searchParams.set(k, v);
  }

  try {
    const authConfig = await getAuthConfig();
    const { challenge } = session.payload;
    const tokenSet = await authorizationCodeGrant(authConfig, callbackUrl, {
      pkceCodeVerifier: challenge.codeVerifier,
      expectedNonce: challenge.nonce,
      expectedState: challenge.state,
      idTokenExpected: true,
    });
    const userInfo = await fetchUserInfo(
      authConfig,
      tokenSet.access_token,
      tokenSet.claims()!.sub,
    );

    const parsedUserInfo = UserInfoParser.parse(userInfo);

    if (
      parsedUserInfo.resource_access["gcare-education"].roles.indexOf(
        "educator",
      ) < 0
    ) {
      throw new Error("user is not an educator");
    }

    await updateSessionUser(
      session.id,
      {
        access_token: tokenSet.access_token,
        refresh_token: tokenSet.refresh_token,
      },
      parsedUserInfo,
    );
    await updateSessionPayload(session.id, {
      ...session.payload,
      onSuccessRedirect: undefined,
      challenge: undefined,
    });
  } catch (e: any) {
    return NextResponse.json(
      {
        message: "Token Exchange Failed",
        detail: e.message,
      },
      { status: 400 },
    );
  }
  const success_to = session.payload.onSuccessRedirect;
  throw redirect(success_to ? success_to : "/");
}

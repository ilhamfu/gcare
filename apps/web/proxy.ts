import { BASE_URL } from "@/config";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {
  const headers = req.headers;
  const baseurl = new URL(req.nextUrl.pathname, BASE_URL);
  headers.set("X-Current-Path", baseurl.href);
  return NextResponse.next({
    request: {
      headers,
    },
  });
}
export const config = {
  matcher: [
    // Exclude API routes, static files, image optimizations, and .png files
    "/((?!api|_next/static|_next/image|.*\\.png$).*)",
  ],
};

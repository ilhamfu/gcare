import { tusServer } from "@/tus";
import { NextRequest } from "next/server";

const handleAuthWeb = (req: NextRequest) => tusServer.handleWeb(req);

export const GET = handleAuthWeb;
export const POST = handleAuthWeb;
export const PATCH = handleAuthWeb;
export const DELETE = handleAuthWeb;
export const OPTIONS = handleAuthWeb;
export const HEAD = handleAuthWeb;

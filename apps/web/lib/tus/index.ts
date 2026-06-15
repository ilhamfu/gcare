import "server-only";
import { parseCookie } from "cookie";
import { Server } from "@tus/server";
import { FileStore } from "@tus/file-store";
import { SESSION_COOKIE_NAME } from "@/config";
import { unsignSessionId } from "@/auth/util";
import { getSession } from "@/db/dto/get-session";
import { db } from "@/db";
import { temporaryFileSchema } from "@/db/schema/temporary-file";
import { eq } from "drizzle-orm";

export const tusServer = new Server({
  path: "/upload",
  datastore: new FileStore({ directory: "./storages/temp" }),

  async onUploadCreate(req, upload) {
    const cookieHeader = req.headers.get("cookie");

    if (!cookieHeader) throw { status_code: 403, body: "Unauthorized" };
    const parsedCookie = parseCookie(cookieHeader)[SESSION_COOKIE_NAME];
    if (!parsedCookie) throw { status_code: 403, body: "Unauthorized" };
    const unsignedSessionId = unsignSessionId(parsedCookie);
    const session = await getSession(unsignedSessionId);
    if (!session?.user) throw { status_code: 403, body: "Unauthorized" };

    return { ...upload.metadata };
  },
  async onUploadFinish(_, upd) {
    try {
      await db
        .insert(temporaryFileSchema)
        .values({
          id: upd.id,
          file_name: upd.metadata?.filename,
          file_type: upd.metadata?.filetype,
        })
        .onConflictDoUpdate({
          target: temporaryFileSchema.id,
          set: {
            file_name: upd.metadata?.filename,
            file_type: upd.metadata?.filetype,
            consumed: false,
          },
        });
      return { status_code: 204, body: "" };
    } catch (e) {
      throw { status_code: 500, body: "error when uploading file parts" };
    }
  },
});

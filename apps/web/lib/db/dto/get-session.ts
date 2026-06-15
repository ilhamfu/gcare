import "server-only";

import { db } from "@/db";
export async function getSession(session_id: string) {
  const data =
    (await db.query.sessionSchema.findFirst({
      columns: {
        id: true,
        payload: true,
        auth_token: true,
        flash: true,
      },
      where: { id: session_id },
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
    })) ?? null;

  return data;
}

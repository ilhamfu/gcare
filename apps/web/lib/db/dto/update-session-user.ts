import { UserInfoType } from "@/auth/util";
import { db } from "@/db";
import { sessionSchema, userSchema } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function updateSessionUser(
  session: string,
  auth_token: { refresh_token?: string; access_token: string } | null,
  userInfo: UserInfoType | null,
) {
  if (!userInfo) {
    await db
      .update(sessionSchema)

      .set({ user_id: null, auth_token })
      .where(eq(sessionSchema.id, session));
    return;
  }
  await db.transaction(async (tx) => {
    let userId = await db.query.userSchema
      .findFirst({
        columns: {
          id: true,
        },
        where: {
          subject: userInfo.sub,
        },
      })
      .then((item) => item?.id);
    if (!userId) {
      userId = await tx
        .insert(userSchema)
        .values({
          name: userInfo.name,
          subject: userInfo.sub,
          khanza_employee_id: userInfo.khanza?.employee_id,
        })
        .returning({ id: userSchema.id })
        .then((item) => item[0]?.id);
      if (!userId) throw new Error("created user id cannot be null");
    } else {
      await tx
        .update(userSchema)
        .set({
          name: userInfo.name,
          khanza_employee_id: userInfo.khanza?.employee_id,
        })
        .where(eq(userSchema.id, userId));
    }

    await tx
      .update(sessionSchema)

      .set({ user_id: userId, auth_token })
      .where(eq(sessionSchema.id, session));
  });
}

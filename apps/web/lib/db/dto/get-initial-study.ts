import "server-only";
import { eq, getColumns } from "drizzle-orm";
import { db } from "..";
import { initialStudySchema, userSchema } from "../schema";

export async function getInitialStudyByEncounterCode(encounter_code: string) {
  const data = await db
    .select({
      ...getColumns(initialStudySchema),
      educator_name: userSchema.name,
    })
    .from(initialStudySchema)
    .innerJoin(userSchema, eq(userSchema.id, initialStudySchema.educator_id))
    .where(eq(initialStudySchema.encounter_code, encounter_code))
    .limit(1)
    .then((result) => result.at(0) ?? null);

  return data;
}

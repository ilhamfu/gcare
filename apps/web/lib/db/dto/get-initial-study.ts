import "server-only";
import { eq } from "drizzle-orm";
import { db } from "..";
import { initialStudySchema } from "../schema";

export async function getInitialStudyByEncounterCode(encounter_code: string) {
  const data = await db
    .select()
    .from(initialStudySchema)
    .where(eq(initialStudySchema.encounter_code, encounter_code))
    .limit(1)
    .then((result) => result.at(0) ?? null);

  return data;
}

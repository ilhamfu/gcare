"use server";
import { getOrAssertAuth } from "@/auth";
import { InitialStudyFormOutput } from "../schema/initial-study";
import createInitialStudyDto from "@/db/dto/create-initial-study";

export const createInitialStudyCase = async (
  encounter_code: string,
  data: InitialStudyFormOutput,
) => {
  const session = await getOrAssertAuth();
  await createInitialStudyDto(session.user.id, encounter_code, data);
};

"use server";

import { getTemporaryFileById } from "@/db/dto/get-temporary-file";
import { setEducationVerifiedDto } from "@/db/dto/set-education-verified";
import { drive } from "@/file";
import {
  VerificationInput,
  VerificationSchema,
} from "@/schema/verify-education";

export const verifyEducations = async (education: VerificationInput) => {
  const parsedEducation = VerificationSchema.parse(education);
  const temporary_file = await getTemporaryFileById(parsedEducation.proof);

  if (!temporary_file)
    throw new Error("temporary file is not found or already deleted");

  if (temporary_file.consumed) throw new Error("temporary file already used");

  await drive
    .use(temporary_file.drive)
    .copy(
      `temp/${parsedEducation.proof}`,
      `verification/image/${parsedEducation.proof}.png`,
    );

  const file_url = await drive
    .use("fs")
    .getUrl(`verification/image/${parsedEducation.proof}.png`);

  return await setEducationVerifiedDto(parsedEducation, file_url);
};

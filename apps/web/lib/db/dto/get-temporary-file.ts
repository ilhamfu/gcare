import "server-only";
import { db } from "..";

export const getTemporaryFileById = async (id: string) => {
  return await db.query.temporaryFileSchema.findFirst({
    columns: {
      id: true,
      drive: true,
      file_name: true,
      file_type: true,
      consumed: true,
    },
    where: {
      id,
    },
  });
};

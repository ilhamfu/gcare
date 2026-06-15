import "server-only";
import { DriveManager } from "flydrive";
import { FSDriver } from "flydrive/drivers/fs";
import { z } from "zod/v4";

export const DriveConfigSchema = z
  .object({
    id: z.string(),
  })
  .and(
    z.discriminatedUnion("type", [
      z.object({
        type: z.literal("local"),
        config: z.object({
          location: z.string(),
        }),
      }),
      z.object({
        type: z.literal("s3"),
        config: z.object({}),
      }),
    ]),
  );

export type DriveConfigType = z.infer<typeof DriveConfigSchema>;

const DRIVE_CONFIG = DriveConfigSchema.array().parse([
  {
    id: "fs",
    type: "local",
    config: {
      location: "file:///home/hp2k/Projects/rsugmc/gcare/apps/web/storages",
    },
  },
]);

export const drive = new DriveManager({
  default: "fs",

  /**
   * A collection of services you plan to use in your application
   */
  services: Object.fromEntries(
    DRIVE_CONFIG.map((item) => {
      let fun;
      switch (item.type) {
        case "local":
          fun = () =>
            new FSDriver({
              location: new URL(item.config.location),
              visibility: "public",
              urlBuilder: {
                async generateURL(key) {
                  return `http://localhost:3000/storages/${key}`;
                },
              },
            });

          break;
        default:
          throw new Error("Drive type not supported");
      }
      return [item.id, fun];
    }),
  ),
});

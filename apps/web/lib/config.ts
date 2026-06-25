import "server-only";

export const SESSION_COOKIE_NAME =
  process.env.SESSION_COOKIE_NAME ?? "__GCARE-EDUCATION";
export const APP_SECRET =
  process.env.APP_SECRET ?? "EdrxpgV6xqbe/MCLgKtqrl6zxaxJ6BAZXo9qKo3teUM=";
export const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";

export const KEYCLOAK_REALMS =
  process.env.KEYCLOAK_REALMS ?? "https://auth.rsugmc.com/realms/gcare_dev";
export const KEYCLOAK_CLIENT_ID =
  process.env.KEYCLOAK_CLIENT_ID ?? "gcare-education";
export const KEYCLOAK_SECRET =
  process.env.KEYCLOAK_SECRET ?? "cQurJiruSQX5jnggBqcA6TROUVfDg3y1";

export const KEYCLOACK_REDIRECT_URL = `${BASE_URL}/auth/callback`;

export const KHANZA_DB_URI =
  process.env.KHANZA_DB_URI ??
  `mysql://root:tiitrsuGmc!@192.168.1.111:3306/sik`;
export const DATABASE_URL = process.env.DATABASE_URL ?? "";
//export const KHANZA_DB_URI = `mysql://root:tiitrsuGmc!@0.tcp.ap.ngrok.io:29821/sik`;

export const ALLOWED_ORIGINS = ["http://localhost:3000"];
export const STORAGE_PATH =
  process.env.STORAGE_PATH ??
  "file:///home/hp2k/Projects/rsugmc/gcare/apps/web/storages";

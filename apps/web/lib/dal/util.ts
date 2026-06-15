"use server";
import { RedirectableError } from "./error";

export async function handleRedirect<T>(fun: () => Promise<T>): Promise<T> {
  try {
    return await fun();
  } catch (err) {
    if (err instanceof RedirectableError) {
      err.redirect();
    }

    throw err;
  }
}

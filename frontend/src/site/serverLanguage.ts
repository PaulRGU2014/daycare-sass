import "server-only";
import { cookies } from "next/headers";
import { getLanguage } from "./language";

export async function getCurrentLanguage() {
  return getLanguage((await cookies()).get("preferredLanguage")?.value);
}

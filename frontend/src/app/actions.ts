'use server'

import {cookies, draftMode} from 'next/headers'

export async function disableDraftMode() {
  const disable = (await draftMode()).disable()
  const delay = new Promise((resolve) => setTimeout(resolve, 1000))

  await Promise.allSettled([disable, delay]);
}

export async function setLanguage(formData: FormData) {
  const language = formData.get("language");
  if (language !== "en" && language !== "es") {
    throw new Error("Unsupported language");
  }
  (await cookies()).set("preferredLanguage", language, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
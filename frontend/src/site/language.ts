export type Language = "en" | "es";

export function getLanguage(value: unknown): Language {
  return value === "es" ? "es" : "en";
}

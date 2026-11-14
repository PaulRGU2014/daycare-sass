export const apiVersion = process.env.SANITY_STUDIO_API_VERSION || "2024-08-15";

function required(value: string | undefined, name: string): string {
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export const projectId = required(process.env.SANITY_STUDIO_PROJECT_ID, "SANITY_STUDIO_PROJECT_ID");
export const dataset = required(process.env.SANITY_STUDIO_DATASET, "SANITY_STUDIO_DATASET");

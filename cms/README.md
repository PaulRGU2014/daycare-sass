# Standalone Sanity Studio

The `cms` app builds independently from `frontend`; both use `shared/themes.ts`.
Keep the repository root available as the build context when deploying either
app. The previous embedded `/admin` route has been removed.

Use the Node version specified in `frontend/.nvmrc`. In this directory, copy
`.env.example` to `.env.local`, configure the Sanity project ID and dataset to
match the frontend, then run `npm ci --legacy-peer-deps` and `npm run dev`.
Sanity Studio defaults to port 3333. Studio environment variables prefixed
`SANITY_STUDIO_` are public in the built bundle: never put credentials in them.
Build with `npm run build`. For production, set
`SANITY_STUDIO_PREVIEW_ORIGIN` to the absolute frontend origin before building.
Set the frontend's `NEXT_PUBLIC_SANITY_STUDIO_URL` to the deployed Studio URL.
Configure both origins in the Sanity project's CORS settings, allowing
credentials for the Studio origin, and configure the frontend preview secret,
read token and revalidation webhook. Verify preview and publishing after
deployment. The Studio's authentication and Sanity permissions are separate
from the future school accounts.

Editors can choose the Studio interface language in Sanity's user menu;
the Spanish locale covers Sanity's interface, not every custom schema title
or dashboard widget. Page, Menu, and Footer documents support English and
Spanish translations via the document translation menu. For an existing
document without a language, use that menu to assign **English** first, then
create a Spanish version. Create and publish translated Menu and Footer
documents too. Keep each translated Page's URL identical to its English
version. Publish both versions; setting the Studio interface language does not
translate content. The website falls back to English for missing translations.

This is still a single-school Studio and dataset. Do not give multiple schools
access or store private child records until tenant isolation is designed and
tested. Revoke or rotate any credentials previously committed to Git; removing
them from current files does not revoke them or erase repository history.

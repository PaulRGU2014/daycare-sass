This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Website builder

In the standalone Sanity Studio (`../cms`), edit **Website settings** to choose one of ten
public website color palettes. Publish the settings to apply them; the website
uses the original Honey palette when no setting exists. Published changes can
take up to 60 seconds to appear outside draft mode. The themes apply to shared
background, accent, surface and text colors; existing branded artwork and
other component-specific colors are not yet themed.

Pages contain an ordered list of reusable components. The same component type
can be added more than once with different content.

This is still a single-school site using one Sanity dataset. It does not yet
provide tenant isolation, school accounts, portals, payments, feature selection,
custom domains, or separate admin themes. Do not use it to store private child
or parent records.

The subscriber reset script is destructive and requires the Sanity project,
dataset, and write token to be supplied through environment variables. Never
commit tokens to the repository. Any previously committed token must be
revoked or rotated even after it has been removed from the current code.

Run the focused website-builder tests with `node --experimental-strip-types --test tests/website-builder.test.cjs`
after installing dependencies.

## English and Spanish

Visitors can choose English or Spanish on school pages. The choice is stored
in a one-year, HTTP-only cookie and defaults to English. Page, menu and footer
content comes from the matching Sanity translation; each independently falls
back to English when Spanish has not been published. Existing documents without
a language are treated as English. Translations are authored by editors, not
automatically generated. The pre-launch `/platform` page remains English.

The Studio is a separate application; see [../cms/README.md](../cms/README.md).
Set `NEXT_PUBLIC_SANITY_STUDIO_URL` to its absolute URL for visual editing.
Deploy using the repository as the build context: both applications use
`shared/themes.ts`. Removing the old `/admin` route means its old URL must be
updated in bookmarks, preview settings and integrations.

## Supabase development setup

The planned multi-organization SaaS will use a separate Supabase project.
Copy `.env.example` to `.env.local` if you have not already done so, and set
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the
project's Connect dialog. Use the publishable key, not a secret or `service_role`
key. Never put privileged credentials in `NEXT_PUBLIC_` variables or commit
`.env.local`.

These settings are preparation only: the app does not yet connect to Supabase,
and no tenant isolation or school website editor has been implemented. Database
changes require a separate migration; the publishable key cannot apply it.

## Platform landing page

`/platform` is a pre-launch concept for the SaaS marketing site. It is
deliberately marked `noindex` and does not offer signup, collect leads, or take
payments. The name is provisional. The planned features are not available
yet, and pricing and terms must be finalized before advertising an offer.
The existing school's analytics and cookie banner are not included on this
route. The landing page does not change the existing single-school CMS.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

<!-- stripe-projects-cli managed:agents-md:start -->
## Stripe Projects CLI

This repository is initialized for the Stripe project "daycare-sass".

## Tools used

- [Stripe CLI](https://docs.stripe.com/stripe-cli) with the `projects` plugin to manage third-party services, credentials, and deployments for this project. Use the stripe-projects-cli to manage deploying and access to third party services.
<!-- stripe-projects-cli managed:agents-md:end -->

## Product and design context

This project is evolving into an affordable, multi-organization SaaS for small
daycares and preschools. Each organization should be able to manage one or more
schools and build a distinct, professional website without needing design or
technical expertise. A school-management system may follow later.

The immediate priority is a self-service school website experience: choose a
design, enter school information, preview it, and publish it. The intended first
slice includes staff sign-in, organization and school creation, a basic website
editor, and a public school website. Public sites are intended to use school
subdomains; custom domains may be supported later.

### Design conversation

- Explore welcoming, trustworthy, accessible, mobile-friendly designs that
  help families learn about a school and take the next step toward enrollment.
- Consider both audiences: families visiting a school's public website and
  school staff using a simple, approachable editor.
- Envision reusable templates and editable content that let different schools
  express their own identity without requiring a fully free-form design tool.
- Desired school content includes a home/landing page, About, teacher and team
  profiles, blog posts, contact or enrollment information, and newsletter
  signup. Newsletter collection and staff export are planned; sending
  newsletters is not part of the initial scope.
- The owner welcomes design ideas and visual options and wants to discuss them
  before deciding on a direction. Treat these as goals, not a finalized design.

### Current implementation and constraints

- The existing Next.js frontend and separate Sanity Studio power a
  single-school prototype. The `/platform` page is a pre-launch concept, not
  a working signup flow. Keep the existing site working as the SaaS is built.
- Supabase is planned for authentication and PostgreSQL-backed organization
  data. Its development project has been configured locally, but the app does
  not yet connect to it; tenant isolation, the SaaS editor, and the public
  multi-school websites are not implemented.
- School staff should use a custom SaaS editor rather than Sanity Studio.
  Sanity may remain for platform-managed content.
- Existing school pages support English and Spanish with fallback to English;
  consider localization in new designs.
- Do not use real child or family records in the prototype. Never expose
  credentials or commit local environment files.

# CompassionSTL

**CompassionSTL** is a free, all-in-one directory of community resources in St. Louis and Missouri — verified links and phone numbers for food, housing, medical care, mental health, job training, and more, so people don't have to search dozens of websites to find help.

**Live site:** [https://compassionstl.org](https://compassionstl.org)
**Source code:** [github.com/FreeForCharity/FFC-EX-compassionstl.org](https://github.com/FreeForCharity/FFC-EX-compassionstl.org)

## Manage this site

The "Manage this site" link in the website footer points here. Anyone on the charity's team who
wants to change the website starts with this section.

### Site owners: the charity's staff and board

You decide what the site says. You do not need to know any code. You describe a change in plain
English to an AI assistant, check the preview, and approve it.

1. **Get access.** Create a free GitHub account with two-factor sign-in turned on, then ask FFC
   to add you to this repository. Then
   [accept the repository invitation](https://ffcadmin.org/site-owner/accept-invitation/).
2. **Set up your AI assistant once.** Follow
   [Edit your charity's website](https://ffcadmin.org/site-owner/). It covers the one-time AI assistant and GitHub
   setup. When it asks which repository to use, give it `FreeForCharity/FFC-EX-compassionstl.org`.
3. **Take the training.** [Site owner training](https://ffcadmin.org/site-owner/training/) covers making a first edit,
   previewing it and publishing it safely.
4. **Look up common changes.** The [common edits cookbook](https://ffcadmin.org/site-owner/common-edits/) shows how to update
   contact details, add an event, or swap a photo.

The optional FFC helper skills give your assistant FFC's rules and steps:

- Claude: <https://github.com/FreeForCharity/FFC-IN-Claude-Plugins>
- Gemini: <https://github.com/FreeForCharity/FFC-IN-Gemini-Gems/releases/download/latest/free-for-charity-helper.zip>

### Site managers: volunteers who make larger changes

You work in this repository directly, with an AI coding assistant or by hand.

- [Web developer training](https://ffcadmin.org/training/web-developer/)
- [Developer environment setup](https://ffcadmin.org/developer-environment-setup/), with separate guides for each AI coding
  tool
- [All FFC guides](https://ffcadmin.org/guides/)

### Getting help

The help section of [Edit your charity's website](https://ffcadmin.org/site-owner/) explains how to reach FFC,
including by text message. Please don't post personal details in GitHub issues; this repository
is public.

## Site pages

| Page               | Path                | Content                                                                                  |
| ------------------ | ------------------- | ---------------------------------------------------------------------------------------- |
| Home               | `/`                 | What CompassionSTL is, category quick links, emergency & quick help, how to use the site |
| All Resources      | `/resources`        | The complete categorized community resource directory                                    |
| Social Workers     | `/social-workers`   | Free help from social workers at St. Louis County Library, plus family resources         |
| Education & Career | `/education-career` | College planning, financial aid, apprenticeships, adult education, and job search        |
| Disclaimer         | `/disclaimer`       | Disclaimer and research tools                                                            |

## Editing content

- **Branding / SEO:** `src/lib/site.config.ts`
- **Directory listings:** `src/data/resources.ts`, `src/data/social-workers.ts`, `src/data/education-career.ts` (typed data rendered by `src/components/resource-directory/`)
- **Homepage cards:** `src/components/home-page/`
- **Site design:** the CompassionSTL styles live in `src/app/globals.css` (ported from the charity's original stylesheet)

Always verify hours, phone numbers, and eligibility directly with each organization before publishing changes. For emergencies, call 911.

## Development

```bash
pnpm install        # install dependencies
pnpm run dev        # local dev server
pnpm run format     # prettier
pnpm run lint       # eslint
pnpm run check:drift # FFC best-practice checks (kebab-case routes, secrets, CSP sync)
pnpm test           # unit tests (jest)
pnpm run build      # static export to ./out
pnpm run test:e2e   # Playwright end-to-end tests
```

The site is a static Next.js (App Router) export deployed to GitHub Pages via `.github/workflows/deploy.yml`.

## Hosting

This website is hosted and maintained at no cost to the charity by [Free For Charity](https://freeforcharity.org), a 501(c)(3) nonprofit that provides free websites and domain management for nonprofit organizations. Security reports: see [SECURITY.md](./SECURITY.md) and `/.well-known/security.txt`.

## License

See [LICENSE](./LICENSE).

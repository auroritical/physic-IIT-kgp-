# Department of Physics, IIT Kharagpur: website proposal

A proposed design. It is not the department's official website, and it says so on every page until `NEXT_PUBLIC_SITE_APPROVED=true`.

## Run it

Needs Node.js 22.

    npm install
    cp .env.example .env.local
    npm run dev

Open http://localhost:3000.

## Where things are

- `src/content/facts.ts`: contact details, programmes and research areas, each with its source
- `src/content/site.ts`: every page, its place in the menu and its content
- `src/components`: header, footer and shared page parts
- `src/app`: homepage, inner pages, search, sitemap
- `tests/check_site.py`: checks every link, page width, menu and search against `npx next start -p 3111`

## Progress

- [x] Stage 1: design system, header, footer, homepage
- [ ] Stages 2 and 3: every page exists with its navigation; directories, courses, filters, pagination and forms are still to build
- [ ] Stage 4: Postgres database, accounts with authenticator-app codes, five admin roles, uploads, audit log
- [ ] Stage 5: department Google Calendar, donation route (needs institute approval)
- [ ] Stage 6: security, permission and performance testing; deployment

Unverified details are shown as "Information awaited from the department". Do not replace them with guesses.

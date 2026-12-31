# Department of Physics, IIT Kharagpur: website

A static site built with Next.js. There is no admin login or database yet; content lives in the files listed below.

## Run it

Needs Node.js 22.

    npm install
    cp .env.example .env.local
    npm run dev

Open http://localhost:3000.

## Publish it

**Vercel, for review:** import this repository at vercel.com/new and press Deploy. The defaults are right. Search engines stay blocked.

**IIT Kharagpur hosting, for the final site:** set `NEXT_PUBLIC_SITE_URL` to the final address and `NEXT_PUBLIC_ALLOW_INDEXING=true`, run `npm run build`, and copy everything inside `out/` (including the hidden `.htaccess`) to the root of the web server. The site expects its own address, such as a subdomain, rather than a folder inside another site.

## Edit the content

| To change | Edit |
| --- | --- |
| Address, programmes, admission routes, research areas | `src/content/facts.ts` |
| Course tables | `src/content/curriculum.ts` |
| Faculty profiles | `src/content/faculty.ts` |
| Students, staff, scholars | `src/content/people.ts` |
| Labs, awards, papers, news, openings | `src/content/records.ts` |
| Page text and menus | `src/content/site.ts` |
| Academic advisors, activities, student voices | `src/components/ui.tsx` |
| Hide or show search and the Support page | `showSearch` and `showSupport` in `src/lib/config.ts` |
| Opening advertisements (PDF) | Put the file in `public/documents`, then set `document` in `src/content/records.ts` |
| Colours | The first line of `src/app/globals.css` |
| Photographs | Put the file in `public/images`, then add a line in `src/content/photos.ts` |
| Logo | `public/iitkgp-logo.png` and `public/iitkgp-logo-white.png` |

Entries named XYZ and lines starting "To be added" are placeholders. Sources for the real data are noted at the top of each file.

## Check it

`npm run build`, then `python3 tests/check_site.py` (needs Playwright for Python). It opens every page and tests menus, search, filters, page numbers and the layout on phones.

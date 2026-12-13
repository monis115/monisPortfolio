# Monis Raza • Engineering portfolio

Next.js App Router with strict TypeScript, Tailwind CSS, Geist, Motion, GSAP ScrollTrigger and Lenis. The hero uses original procedural artwork and CSS perspective. The Three.js playground loads React Three Fiber and Drei on demand.

## Run locally

Use Node 22.23 or a compatible recent Node 22 release and npm. The lockfile is included.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3100
```

Open [the portfolio](http://127.0.0.1:3100) or [the recruiter summary](http://127.0.0.1:3100/recruiter). No credentials are required. Copy `.env.example` to `.env.local` to override defaults. Restart after changing environment variables.

```sh
npm run lint
npm run check
npm run build
npm start -- --hostname 127.0.0.1 --port 3110
```

Run `TEST_URL=http://127.0.0.1:3110 npm test` in another terminal to check the production server. Smoke tests cover the main routes, static files, missing pages, activity data and invalid form requests. They do not submit valid messages. The rate limiter can reject repeated tests in the same minute.

## Explore

- Cmd/Ctrl + K opens section navigation, case studies, theme, downloads and social profiles. Escape dismisses dialogs.
- Use the backtick key or terminal icon for the simulated shell. Try help, Tab completion, arrow history, theme and sudo. Input only selects predefined responses.
- Playground has a simulated cache miss, adjustable bubble sort and an orbitable torus knot. Drag, zoom, pause or switch to wireframe. The backend diagram makes no real banking requests.
- Theme persists locally. Audio is opt-in for the current page. Reduced motion disables the hero animation, Lenis and scroll reveals.
- Ask Monis serves reviewed answers. Local keyword matching works without a provider. An optional OpenAI call chooses an FAQ index, and the server streams the corresponding approved text. Model-generated prose and executable commands never reach visitors.

## Configuration

| Environment variable | Purpose |
| --- | --- |
| SITE_URL | Set to the public HTTPS origin for sitemap and social previews. Falls back to the Vercel project production URL or localhost. |
| OPENAI_API_KEY | Optional server-side FAQ classification. When enabled, questions go to OpenAI. |
| OPENAI_MODEL | Optional compatible chat completions model. Defaults to gpt-4.1-mini. |
| RESEND_API_KEY | Optional server-side contact delivery. |
| CONTACT_FROM | Sender address on a domain verified with Resend. Set together with the Resend key. |

Keep keys out of client code, Git and NEXT_PUBLIC variables. The contact endpoint validates fields, checks a honeypot and limits requests. Without a configured sender, or during a provider failure, the browser prepares a mailto draft. The visitor must send it in their email client. The address is also displayed with a copy button.

The API uses per-process limits of 12 assistant requests and 4 contact attempts per IP per minute. These reset on a cold start. For multi-instance traffic add platform rate limits or a shared store and use trusted proxy headers. Set provider spending limits before enabling paid APIs.

## Update content

- Edit `app/data.ts` for identity, links, work history, achievements, skills, projects and FAQ. Keep FAQ order aligned with the classifier in `app/api/[action]/route.ts`. Update the first-person introduction in `app/Portfolio.tsx` when changing roles.
- Add a Project record and a 16:10 `public/<slug>.webp`. The slug determines the route, sitemap entry and command palette entry. Use four short labels for the SVG flow. Include optional live and video paths. Adjust the video caption in the case template for new footage. The first three records are the featured work.
- Replace `public/portrait.webp` and `public/Monis-Raza.pdf` with approved public copies. The supplied PDF was redacted to remove the phone number. Check links and hidden metadata before replacing it.
- Regenerate desktop and mobile artwork with `npm run art` from the repository root. Source geometry and lighting are in `scripts/art.mjs`.
- The GitHub public repository count and LeetCode difficulty counts refresh via the server with a six-hour cache and a dated snapshot on error. Account handles are in the stats route. The contribution calendar is a dated GitHub GraphQL export in `app/activity.json`. Refresh it with an authenticated GitHub CLI and update the snapshot date in data.ts.

```sh
gh api graphql -f query='query{user(login:"monis115"){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}' --jq '[.data.user.contributionsCollection.contributionCalendar.weeks[].contributionDays[]|[.date,.contributionCount]]' > app/activity.json
```

## Evidence and assets

- [CampusConnect](https://github.com/monis115/CampusConnect) and [Angular client](https://github.com/monis115/CompusConnect). The public [portal](https://rareeduportal.com) provided the sign-in screenshot. Deployment, OAuth, caching and contract responsibilities are described in the supplied résumé. The source tree supports the controller count and ledger examples.
- [MedCore API](https://github.com/monis115/MedCoreBackend) and [MedCore client](https://github.com/monis115/MedCoreFrontend). The setup screenshot comes from a local Angular run. The repository walkthrough is an illustration with fictional records.
- [ZorixLab source](https://github.com/monis115/ZorixLab) and [live website](https://zorixlab.com). The public home page supplied the screenshot.
- CodeChef and HackerRank figures come from the résumé. Add verified profile URLs before linking them. No combined problem count is inferred. The LinkedIn address comes from the résumé.

## Deploy to Vercel

1. Review public contact information, résumé, case studies and screenshots. The GitHub destination is public. Push only when ready to publish the source.
2. Import monis115/monisPortfolio in Vercel, select Next.js and use the repository root. Select Node 22 and keep the default Next.js build and output settings. API routes require a server runtime.
3. Set SITE_URL and any optional server credentials separately for preview and production. Enable deployment protection for private reviews.
4. Verify /recruiter, the three /projects routes, résumé download, keyboard navigation, mobile menu, both themes and reduced motion. Check the sitemap, contact fallback and assistant. After configuring providers, use an approved test recipient and check delivery and model classification.
5. Run Lighthouse on the deployed origin and inspect mobile layout and keyboard access manually. Promote the reviewed build when authorized.

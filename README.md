# Assiduous Website

The marketing website for [Assiduous](https://assiduous.tech): a static HTML/CSS/JS site with no build step.

## Structure

```
.
├── index.html                 # Home
├── BaseCamp.html              # Product: Base Camp
├── Autopilot.html             # Product: Autopilot
├── NeoSponsor.html            # Product: NeoSponsor
├── Pricing.html               # Pricing (also a section at index.html#pricing)
├── Investors.html             # Investors (#private, #public)
├── About.html  Careers.html  Contact.html  RequestDemo.html
├── Insights.html              # Insights index
├── Post-*.html                # Insight articles
├── Privacy.html  TermsOfService.html  Cookies.html
├── Terms.html                 # Redirects to TermsOfService.html
├── FAQ.html                   # Redirects to index.html
└── assets/
    ├── fonts/manrope.woff2    # Self-hosted Manrope
    ├── logo-white.png, neo-*.png
    ├── hero-*.mp4, about-*.mp4 (+ poster .jpg)
    ├── assiduous-film.mp4     # Home page film (+ poster .jpg)
    ├── *-live.jpg, *-c.jpg    # Product screenshots (current)
    ├── screen-*.webp          # Product screenshots (earlier set)
    ├── *-listing.jpg          # Listing day photos
    ├── Assiduous-NeoSponsor-Brochure-*.pdf
    ├── stage-*.webp           # Lifecycle stage images
    ├── ir-*.webp              # Investor-relations examples
    ├── client-*.png           # Client logos
    ├── partner-*.png|svg      # Partner logos
    ├── team-*.webp            # Team photos
    └── team/team-*.webp       # About page gallery
```

Each page is self-contained: styles and scripts are inline, and assets are referenced with relative paths (`assets/...`). Manrope is loaded from Google Fonts, with the local `assets/fonts/manrope.woff2` as a fallback.

## Run locally

Any static file server works. From the repository root:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

Opening `index.html` directly in a browser also works for most pages, but a server is closer to production (videos and fonts behave the same as when hosted).

## Editing

- Edit the `.html` files directly. Shared parts (nav, footer) are repeated in every page, so change them in all pages.
- Add new images and videos under `assets/` and reference them with a relative path.
- Keep images as `.webp` and videos as compressed `.mp4` to keep pages light. GitHub rejects single files over 100 MB.

## Deploy

The site is plain static files, so it can be hosted anywhere: GitHub Pages, Netlify, Cloudflare Pages, S3 + CloudFront, and so on. Point the host at the repository root; there is no build command.

## Source of design and assets

The pages and assets come from the "Assiduous website (test)" Claude artifact (December 2026).
Earlier assets match the `assiduous-site` folder on the company SharePoint
(`Website_Publicity_PR_Comms / 2. Website & Assets / 4. 2026 / assiduous-site`).

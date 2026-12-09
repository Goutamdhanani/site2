# Oddwebs Studio

[Oddwebs](https://oddwebs.com/) is an independent, founder-led studio. We design and build websites, online stores, mobile apps, and custom software for clients in the US and Canada.

## Work and project guides

- [Selected Work](https://oddwebs.com/work/) includes real client work and clearly labeled interface demos.
- [Kesari case study](https://oddwebs.com/work/kesari/) shows how an event website connects discovery, show details, and ticket booking.
- [Project guides](https://oddwebs.com/guides/) cover project scoping, website redesign, store testing, and preparing a mobile or custom software project for a quote.
- [Services and project pricing](https://oddwebs.com/services/) explain the kinds of projects Oddwebs takes on. Projects start at $199 USD. We quote each project separately based on its scope.

## Build the site

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run build
npm run check
npm run preview
```

The preview runs at [localhost:4173](http://localhost:4173/). The build generates static public pages from `studio/` and compiles the existing React application to `dist/legacy/`. See the [studio deployment notes](STUDIO-README.md) for the contact endpoint and hosting setup.

## Public discovery

The same build writes the [XML sitemap](https://oddwebs.com/sitemap.xml), [public site data](https://oddwebs.com/site-data.json), and [AI-readable site index](https://oddwebs.com/llms.txt). The build checks verify that the sitemap and public data agree and that internal links resolve.

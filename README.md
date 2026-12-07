# Yixin Song's academic homepage

This Astro site contains a profile, a research index with optional project pages, and a CV page. The configured address is [easonsong208.github.io](https://easonsong208.github.io).

## Local development

Use Node.js 24 and npm, as in the deployment workflow. Run these commands from the repository root.

```sh
npm ci
npm run dev -- --background
npm run dev -- status
```

The dev server defaults to [localhost:4321](http://localhost:4321). Use `npm run dev -- logs` to read the logs or `npm run dev -- stop` to stop the server.

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. The preview command serves that build locally.

## Update the homepage

- Edit [`src/data/profile.ts`](src/data/profile.ts) to update the name, affiliation, bio, interests, email, and public links. A homepage monogram is shown until a photo is configured.
- Save an approved photo in `public/images/` and set `photo: { src: '/images/profile.webp', alt: 'Portrait of Yixin Song' }`. You can supply `srcset` and intrinsic `width` and `height` for responsive loading. Paths in data start at the website root, so omit `public` from URLs.
- Edit the `news`, `education`, and `honors` arrays in [`src/data/content.ts`](src/data/content.ts). Use `YYYY-MM-DD` for dated news. Empty news and awards sections are hidden.
- Shared typography, colors, spacing, and link treatments are in [`src/styles/global.css`](src/styles/global.css).

## Add research

Add an entry to `projects` in [`src/data/content.ts`](src/data/content.ts). Use a unique, lowercase, hyphenated `slug` and supply the `title` and a short `abstract` for the homepage and the Research page.

| Optional field | Value |
| --- | --- |
| `authors` | Author names in display order |
| `dates`, `affiliation`, `advisor` | Project dates, institution, and supervisor |
| `cover` | An object with `src`, descriptive `alt` text, and optional `srcset`, pixel `width`, and pixel `height` |
| `paper`, `code` | Public URLs for the paper and source code |
| `video` | An object with a playable `src` such as an MP4, and optional `poster`, WebVTT `captions`, and `watchUrl` |
| `featured` | Set to `true` to select the project for the homepage |
| `details` | Additional paragraphs for the Research page. At least one paragraph also generates a page at `/research/<slug>/` and adds it to the sitemap |

Add public papers to `publications` in the same file with `title`, `authors`, `venue`, `year`, and the public `paper` URL. A `code` URL is optional. The Publications section appears when the list has an entry.

Store approved local images, videos, and captions under `public/`. Files there are copied straight into the production build. Keep unpublished projects and assets outside the repository until they are cleared for public release.

## Add a CV

Keep the private original outside the repository. Use the same release-approved PDF to generate both the encrypted download and the public preview. On macOS with zsh, enter the download password at the prompt.

```sh
cv_public="$HOME/Downloads/Yixin_Song_CV_Public.pdf"
read -rs 'cv_password?CV password: '
printf '\n'
printf '%s\n' "$cv_password" | node scripts/encrypt-cv.mjs "$cv_public" public/cv/yixin-song-cv.enc
unset cv_password
```

To make the CV pages readable on the site, generate preview images with Poppler from a PDF approved for public preview.

```sh
pdftoppm -png -scale-to 1440 "$cv_public" public/cv/yixin-song-cv-page
```

In [`src/data/profile.ts`](src/data/profile.ts), set `cv.src` to `/cv/yixin-song-cv.enc`. Populate `cv.previewPages` in reading order using each image's actual pixel dimensions, for example `{ src: '/cv/yixin-song-cv-page-1.png', width: 1019, height: 1440 }`. The site also accepts lossless WebP previews. Update the preview images with the new CV and remove obsolete images from `public/cv/`.

The preview images are public and can be saved. The browser unlocks the release PDF download with the entered password over HTTPS or on localhost. GitHub Pages serves the encrypted file without rate limits, so anyone who obtains it can try password guesses offline. Short numeric passwords are easy to guess.

## Deploy to GitHub Pages

1. After local review, open the repository's **Settings → Pages** and choose **GitHub Actions** as the source.
2. When ready to publish, push the approved changes and `package-lock.json` to `main`. The [deployment workflow](.github/workflows/deploy.yml) builds with `npm ci` and `npm run build`, uploads `dist/`, and deploys to GitHub Pages. You can also run **Deploy to GitHub Pages** manually from the **Actions** tab using `main`.
3. Check the workflow result in **Actions** and open the deployed address shown by the deployment job.

The base URL is set in [`astro.config.mjs`](astro.config.mjs). The build creates `/sitemap.xml` with the public page URLs, and [`public/robots.txt`](public/robots.txt) points to it. If the domain changes, update both the Astro site URL and the sitemap address in `robots.txt`. [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/).

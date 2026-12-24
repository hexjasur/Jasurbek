<div align="center">
  <img src="./public/images/jasurbek-haydarov.svg" alt="Jasurbek Haydarov" width="760" />
  <p>
    <a href="https://jasurdev.uz/">Live site</a> ·
    <a href="https://jasurdev.uz/blog/">Blog</a> ·
    <a href="https://jasurdev.uz/projects/">Projects</a> ·
    <a href="https://jasurdev.uz/tools/">Tools</a> ·
    <a href="https://t.me/jasurhaydarovcode">Telegram</a> ·
    <a href="./README.uz.md">Özbekça</a>
  </p>
  <p>
    <a href="https://github.com/hexjasur/Jasurbek/actions/workflows/deploy.yml"><img alt="Deploy" src="https://github.com/hexjasur/Jasurbek/actions/workflows/deploy.yml/badge.svg" /></a>
    <a href="https://github.com/hexjasur/Jasurbek/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/hexjasur/Jasurbek/actions/workflows/ci.yml/badge.svg" /></a>
    <img alt="Astro 5" src="https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white" />
    <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white" />
    <img alt="Tauri 2" src="https://img.shields.io/badge/Tauri-2.0-24C8D8?logo=tauri&logoColor=white" />
    <img alt="Rust" src="https://img.shields.io/badge/Rust-1.90+-DEA584?logo=rust&logoColor=white" />
    <img alt="Bun" src="https://img.shields.io/badge/Bun-package_manager-000000?logo=bun&logoColor=white" />
    <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2F4038" />
  </p>
</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/home-dark.webp" />
    <img src="./docs/images/home-light.webp" alt="Home page of jasurdev.uz" width="860" />
  </picture>
</p>

The source of [jasurdev.uz](https://jasurdev.uz/): my portfolio, a blog in English and Uzbek, browser tools and a few small games. The site is static HTML built with **Astro**. The same build ships as a desktop and Android app through **Tauri v2**.

## Quick start

You need [Bun](https://bun.sh/) and Git.

```bash
git clone https://github.com/hexjasur/Jasurbek.git
cd Jasurbek
bun install
bun run dev
```

The site opens at `http://localhost:4321`.

## What is inside

| Section | Contents |
| --- | --- |
| **Blog** | Markdown articles with a contents list, reading progress, related articles, code copy buttons, a language filter, tags and RSS |
| **Projects** | Case studies with screenshots that open full size |
| **Tools** | 14 utilities, from an image compressor to an Uzbek alphabet converter. Most work entirely in the browser; the ones that call an API say so on their page |
| **Playground** | Snake, a reaction test, a visual Git trainer and a terminal |
| **Palette** | `Ctrl` + `K` or `/` searches articles, opens any page and runs actions such as switching the theme |
| **Desktop and Android** | Native builds with a signed auto-updater on desktop |

<p align="center">
  <img src="./docs/images/palette.webp" alt="The Ctrl+K palette with results for git" width="720" />
</p>

## Commands

| Command | What it does |
| --- | --- |
| `bun run dev` | Dev server on port 4321. `dev:host` opens it to the local network |
| `bun run check` | Type-check |
| `bun run build` | Production build in `dist/`, including the search index |
| `bun run preview` | Serve the build. Article search works only here, not in `dev` |
| `bun run images` | Rebuild the responsive image variants |

<details>
<summary><strong>Desktop and Android commands</strong></summary>

These also need [Rust](https://rustup.rs/) 1.90 or newer and, on Windows, the C++ Build Tools. See [Desktop app](./docs/wiki/Desktop-app.md).

| Command | Purpose | Details |
| --- | --- | --- |
| `bun run td` | Run the Tauri desktop app in dev mode. | Spawns Astro on `http://localhost:1420` + native window. |
| `bun run tb` | Build production desktop installer (`.exe` / `.msi`). | Outputs to `src-tauri/target/release/bundle/`. |
| `bun run td:safe` | **RAM/CPU safe dev:** Compiles with a single Rust job. | Uses `cross-env CARGO_BUILD_JOBS=1`. |
| `bun run tb:safe` | **RAM/CPU safe build:** Prevents CPU/RAM exhaustion. | Uses `cross-env CARGO_BUILD_JOBS=1`. |
| `bun run android:init` | Initialize Android target project. | Creates `src-tauri/gen/android` (requires Android Studio / JDK). |
| `bun run android:dev` | Run app on connected Android device or emulator. | — |
| `bun run android:build` | Build release `.apk` / `.aab` package for Android. | — |

</details>

## How it is built

```mermaid
flowchart TD
  subgraph Frontend ["Astro Frontend"]
    SRC["src/ content & pages"] --> ASTRO["astro build"]
    ASTRO --> DIST["dist/<br/>Static HTML / CSS / JS / Pagefind"]
  end

  subgraph WebTarget ["Web Deployment"]
    DIST --> GHP["GitHub Pages (https://jasurdev.uz)"]
  end

  subgraph NativeTarget ["Tauri Desktop & Mobile"]
    DIST -.->|"frontendDist: ../dist"| TAURI["Tauri CLI (Rust)"]
    RUST["src-tauri/ (Cargo.toml, Rust lib/main)"] --> TAURI
    TAURI --> TARGET["src-tauri/target/release/bundle/<br/>.exe, .msi, .apk"]
  end
```

| Layer | Technology |
| --- | --- |
| Pages | [Astro 5](https://astro.build/) with content collections and view transitions |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) and theme tokens in `src/styles/global.css` |
| Search | [Pagefind](https://pagefind.app/), a static index that runs in the browser |
| Social images | [Satori](https://github.com/vercel/satori) and [sharp](https://sharp.pixelplumbing.com/), one per page at build time |
| Native app | [Tauri v2](https://v2.tauri.app/) |
| Hosting | GitHub Pages through GitHub Actions |

```text
src/
├── components/     Header, search palette, contents list, SEO tags
├── content/blog/   Articles in Markdown
├── data/           Projects, tools and playground lists
├── layouts/        Page shell shared by every route
├── lib/            Blog, image, schema and URL helpers
├── pages/          Routes, including RSS and social images
├── plugins/        Markdown post-processing
├── scripts/        Site-wide browser code
└── styles/         Flora theme
src-tauri/          Desktop and Android app
scripts/            Build and maintenance scripts
docs/               Writing guide and wiki
```

### Performance

Four rules keep the site light:

- Images are served in the size the screen needs. `scripts/optimize-images.mjs` writes the variants.
- Animations are short muted videos that load when they are scrolled into view.
- Scroll effects use CSS or `IntersectionObserver`, not scroll listeners.
- Each page loads only its own script, and pages are fetched when a link is hovered.

## Adding content

| To add | Do this | Guide |
| --- | --- | --- |
| An article | Create `src/content/blog/<ascii-slug>.md` | [Writing a blog post](./docs/wiki/Writing-a-blog-post.md) |
| A tool or demo | Create the page and register it in `src/data/` | [Adding a tool](./docs/wiki/Adding-a-tool.md) |
| A project | Add an entry to `src/data/projects.ts` | |

Pages, social images, RSS, sitemap, tag pages and palette entries are generated from these files.

Uzbek text uses the Latin alphabet finalized on October 21, 2026 (Ö, Ğ, Ş, Ç), while tags and file names stay ASCII. The [converter](https://jasurdev.uz/tools/uzbek-alphabet/) handles older text, and the rules are in [`AGENTS.md`](./AGENTS.md).

## Contributing

1. Create a branch from `master`.
2. Run `bun run check && bun run build`.
3. Commit in the [Conventional Commits](https://www.conventionalcommits.org/) format (`feat:`, `fix:`, `docs:`). A Husky hook checks the message.
4. Open a pull request. [CI](./.github/workflows/ci.yml) repeats the check and the build, and a merge to `master` [deploys](./.github/workflows/deploy.yml) the site.

AI coding agents should start with [`AGENTS.md`](./AGENTS.md); reusable skills are in `.claude/skills/`. Report security problems as described in [`SECURITY.md`](./SECURITY.md).

## Configuration

The domain, author, social links and SEO defaults are in `src/config.ts`.

> [!WARNING]
> Variables that start with `PUBLIC_` end up in the published pages, where anyone can read them. Do not put a secret or paid API key in one.

<details>
<summary><strong>Enable comments (Giscus)</strong></summary>

Comments stay hidden until a Giscus category id is set:

1. Enable **Discussions** in the repository settings.
2. Install the [Giscus app](https://github.com/apps/giscus) on the repository.
3. Open [giscus.app](https://giscus.app), choose the repository and category, and copy the generated `data-category-id`.
4. Paste it into `comments.categoryId` in `src/config.ts`.

</details>

<details>
<summary><strong>Enable the contact form (Formspree and Turnstile)</strong></summary>

1. Create a form at [Formspree](https://formspree.io/) and copy its form ID.
2. Set `formspreeFormId` in `src/config.ts` to that ID.
3. The contact form at `/contact/` then submits directly to Formspree.

To protect the form with Cloudflare Turnstile:

1. Create a Turnstile widget for your site's domain in the [Cloudflare dashboard](https://dash.cloudflare.com/).
2. Enable CAPTCHA in the Formspree form settings, select Cloudflare Turnstile and enter the Turnstile **secret key** there.
3. Set the Turnstile **site key** as `turnstileSiteKey` in `src/config.ts`. Keep the secret key in Formspree and never add it to the site code.

</details>

## License

MIT © [Jasurbek Haydarov](https://github.com/hexjasur)

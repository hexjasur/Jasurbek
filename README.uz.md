<div align="center">
  <img src="./public/images/jasurbek-haydarov.svg" alt="Jasurbek Haydarov" width="760" />
  <p>
    <a href="https://jasurdev.uz/">Sayt</a> ·
    <a href="https://jasurdev.uz/blog/">Blog</a> ·
    <a href="https://jasurdev.uz/projects/">Loyihalar</a> ·
    <a href="https://jasurdev.uz/tools/">Vositalar</a> ·
    <a href="https://t.me/jasurhaydarovcode">Telegram</a> ·
    <a href="./README.md">English</a>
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
    <img src="./docs/images/home-light.webp" alt="jasurdev.uz boş sahifasi" width="860" />
  </picture>
</p>

Bu repo [jasurdev.uz](https://jasurdev.uz/) saytining manba kodi: portfolio, inglizça va özbekça blog, brauzerda işlaydigan vositalar va kiçik öyinlar. Sayt **Astro** bilan statik HTML qilib yiğiladi. Şu build **Tauri v2** orqali desktop va Android ilovaga ham aylanadi.

## Işga tuşiriş

[Bun](https://bun.sh/) va Git kerak böladi.

```bash
git clone https://github.com/hexjasur/Jasurbek.git
cd Jasurbek
bun install
bun run dev
```

Sayt `http://localhost:4321` manzilida oçiladi.

## Nimalar bor

| Bölim | Içida nima bor |
| --- | --- |
| **Blog** | Markdown maqolalar: mundarija, öqiş çiziği, öxşaş maqolalar, kodni nusxalaş, til filtri, teglar va RSS |
| **Loyihalar** | Loyihalar tarixi va kattalaştirib köriladigan skrinşotlar |
| **Vositalar** | Rasm siquvçidan özbek alifbosi konverterigaça 14 ta vosita. Köpi butunlay brauzerda işlaydi, taşqi API işlatadiganlari buni öz sahifasida aytadi |
| **Playground** | Snake, reaksiya testi, Git maşqi va terminal |
| **Buyruqlar paneli** | `Ctrl` + `K` yoki `/`: maqola qidiriş, istalgan sahifaga ötiş, mavzuni almaştiriş |
| **Desktop va Android** | Native ilovalar, desktopda imzolangan avtomatik yangilaniş |

## Buyruqlar

| Buyruq | Vazifasi |
| --- | --- |
| `bun run dev` | Dev server, 4321-port |
| `bun run check` | Tiplarni tekşiriş |
| `bun run build` | `dist/` papkasiga production build va qidiruv indeksi |
| `bun run preview` | Buildni köriş. Maqola qidiruvi faqat şu yerda işlaydi |
| `bun run images` | Rasmlarning turli ölçamlarini qayta yaratiş |
| `bun run td` | Desktop ilovani dev rejimida oçiş (Rust kerak) |

## Kontent qöşiş

| Nima | Qayerga | Qöllanma |
| --- | --- | --- |
| Maqola | `src/content/blog/<ascii-slug>.md` | [Writing a blog post](./docs/wiki/Writing-a-blog-post.md) |
| Vosita yoki demo | Sahifa yarating va `src/data/` içida röyxatga qöşing | [Adding a tool](./docs/wiki/Adding-a-tool.md) |
| Loyiha | `src/data/projects.ts` | |

Sahifa, ijtimoiy tarmoq rasmi, RSS, sitemap va teg sahifalari özi yaratiladi.

Özbekça matnda 2026-yil 21-oktabrda tasdiqlangan alifbo işlatiladi (Ö, Ğ, Ş, Ç). Teg va fayl nomlari ASCII böladi. Qoidalar [`AGENTS.md`](./AGENTS.md) faylida.

## Hissa qöşiş

1. `master`dan yangi branch oçing.
2. `bun run check && bun run build` buyruğini işga tuşiring.
3. Commit xabarini [Conventional Commits](https://www.conventionalcommits.org/) formatida yozing: `feat:`, `fix:`, `docs:`.
4. Pull request oçing. `master`ga qöşilgaç, sayt özi deploy böladi.

Arxitektura, sozlamalar va desktop buyruqlari haqida [inglizça README](./README.md) da batafsil yozilgan.

## Litsenziya

MIT © [Jasurbek Haydarov](https://github.com/hexjasur)

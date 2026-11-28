# MCJS Mirror

A static, self-hosted launcher for the Eaglercraft / MCJS WebMC versions currently listed on [mcjs.link](https://mcjs.link). Deploy to GitHub Pages in one click.

The page layout, card structure, build numbers, translators and mirror lines were rewritten on 2026-11-28 to match the redesigned official homepage (one card per game version, one launch button per engine inside the card).

> This is a community mirror, not an MCJS official site. The only official MCJS site is `https://mcjs.link`.

## Quick Start

### Deploy to GitHub Pages

1. Create a new GitHub repository
2. Upload all files to the repository
3. Go to **Settings > Pages**
4. Under "Source", select the branch (e.g. `main`) and folder `/ (root)`
5. Click **Save**
6. Your site will be live at `https://yourusername.github.io/repo-name/`

### Local Development

```bash
python -m http.server 8080
# open http://localhost:8080
```

## Features

- **Official-style layout** - light theme, straight-edged cards, one card per version with JS / WASM-GC buttons, feature check marks and "已停更" markers, exactly following the current mcjs.link homepage
- **Official mirror lines** - low versions use 镜像站 11-17 (plus 1, 2, 5, 6 as legacy fallbacks); high versions use H1 / H2 with a direct link to the R2 source
- **In-page launch** - game files are fetched from the official mirrors and run inside the page (no tab switching), with progress, cancel and "new window" fallback
- **Smart fallback** - if the chosen line fails, the launcher races the remaining lines of the same version
- **Local cache** - downloaded game pages are cached in IndexedDB; the footer offers a one-click cache reset

## Version List (synced 2026-11-28)

| Version | Build | Author / Translator | Engine | Size | Status |
|---------|-------|---------------------|--------|------|--------|
| EaglercraftX 1.8.8 | u53 ultimate | lax1dude / MCJS | WASM-GC · JavaScript | 9.7MB · 21.2MB | Recommended |
| Eaglercraft 1.12.2 | u3 | PeytonPlayz585 / MCJS | WASM-GC · JavaScript | 16.3MB · 29.8MB | Recommended |
| Eaglercraft 26.3 | u1 | hatrix / Enchantment-Niko, o_xer | WASM-GC | ~75MB | 已停更 |
| Eaglercraft 26.2 | u2 | o_xer / Enchantment-Niko, o_xer | WASM-GC | ~70MB | Active |
| Eaglercraft 1.21.11 | u1 beta | Syntaxsavy / Enchantment-Niko | WASM-GC | ~40MB | Active |
| Eaglercraft 1.20.6 | beta 0.1 | eymenwsmc / Enchantment-Niko | WASM-GC | ~40MB | 已停更 |
| Eaglercraft 1.19.4 | u0 | Norshare / Enchantment-Niko | WASM-GC | ~50MB | Active |
| Eaglercraft 1.16.5 | u3 | AcornDev / Enchantment-Niko | WASM-GC | ~35MB | 已停更 |
| Eaglercraft 1.15.2 | u1 | nuraad / 原版全语言翻译 | WASM-GC | ~35MB | Active |
| Eaglercraft 1.14.4 | u1 | eymenwsmc / 原版全语言翻译 | WASM-GC | ~25MB | 已停更 |
| Eaglercraft 1.13.2 | u1 | arlen / Enchantment-Niko | WASM-GC | ~40MB | 已停更 |
| Eaglercraft 1.9.4 | u0 | Norshare / Enchantment-Niko | WASM-GC | 11.7MB | Active |
| Eaglercraft 1.5.2 | SP2 | lax1dude, ayunami2000 / MCJS | JavaScript | 19.9MB | Active |
| Eaglercraft 1.6.4 Forge "Lite" | release | lax1dude | WASM-GC | 25.7MB | Modpack |
| Eaglercraft 1.6.4 Forge "Tech" | release | lax1dude | WASM-GC | 28.3MB | Modpack |
| Eaglercraft 1.6.4 Forge "Skyfactory" | release | lax1dude | WASM-GC | 26.5MB | Modpack |
| Eaglercraft 1.6.4 Forge "Magic" | release | lax1dude | WASM-GC | 30.3MB | Modpack |

### Removed (no longer listed on mcjs.link)

`1.6.4`, `1.2.5`, `Beta 1.7.3`, `Beta 1.3`, `Alpha 1.2.6`, `PixelClient 1.8.8 / 1.8.8 WASM / 1.12.2 / 1.12.2 WASM`, `TuffClient 1.12.2 / 1.12.2 WASM`, plus the hidden legacy lines `旧主站 0`, `镜像站 3 (ipv6.mcjs.cc)` and `镜像站 4 (mirror.mcjs.cc)`.

## File Structure

```
index.html            # launcher page (official-style layout)
css/mcjs.css          # page styles + in-page launcher styles
js/versions.js        # version data, builds, mirror lines (single source of truth)
js/game.js            # game engine: mirror fetch, cache, WASM fallback, iframe launch
js/site.js            # card rendering, mirror modal, launch UI
js/compat.js          # legacy-browser polyfills
sw.js                 # service worker (static + game mirror caching)
download.sh           # optional offline downloader (classic JS/WASM files)
assets/               # favicon and images
```

Legacy launcher files (`js/app.js`, `css/style.css`, plugin modules) are kept in the repository for reference but are no longer loaded by `index.html`.

## Updating Versions

All version data lives in `js/versions.js`:

1. `LOW_MIRRORS` / `HIGH_MIRRORS` hold the official line names and base URLs.
2. Each card is one game version; `builds[]` holds the engine buttons (`engine`, `size`, `path`, `mirrors`).
3. High-version cards use `path: ''` plus absolute `mirrors` (H1 / H2) and a `source` URL for the R2 loader (opened in a new tab because it reads `?ver=` from the page URL).

## Credits

- [MCJS](https://mcjs.link) - Chinese Eaglercraft optimization project (translations, mirrors, relay)
- [Eaglercraft](https://eaglercraft.com) - original WebMC project by lax1dude & ayunami2000
- [Enchantment-Niko](https://enchantment-niko.github.io) - translations for 1.13-26.3 and the R2 source
- This mirror is a community project, not affiliated with MCJS, Mojang or Microsoft

## License

This launcher UI is provided as-is for educational purposes. Game files are third-party content subject to their respective licenses. Minecraft is a trademark of Mojang Studios.

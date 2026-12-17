# Crystal Nest

The official website for Crystal Nest, featuring Minecraft mods, development tools, and resources for modders.

_Desktop and mobile friendly!_

## [Mod Generator](https://crystalnest.it/generator/)

Create your own Minecraft mod with the Crystal Nest Mod Generator!

Based on the [Crystal Nest Cobweb Mod Template](https://github.com/Crystal-Nest/cobweb-mod-template), it automatically generates a customizable mod template using the information you provide.

To get started, create a repository from the official template, then use the generator to update each supported branch with your custom configuration. The generator offers Minecraft 26.x and later branches, with Fabric and NeoForge.

## [Mod Semantic Versioning](https://crystalnest.it/versioning/)

Learn about the Crystal Nest versioning standard, how to interpret mod version numbers, and whether it might be useful for your own projects!

## [Mod Showcase](https://crystalnest.it/mods/)

Explore the Crystal Nest mod collection! Browse released mods, find detailed information, and access relevant links, all through a responsive interface that works across different devices.

## [Mod wikis](https://crystalnest.it/wiki/)

Each project's wiki has a documentation version selector. It preserves the current article when that article exists in the selected edition and opens the edition overview otherwise. Older editions are snapshots, not a promise of ongoing mod support.

Wiki sources live in `wiki/<project>/<edition>/*.md`. Give each page a unique URL slug (its filename) and start it with a level-one heading. Register editions and their ordered page slugs in `wiki/catalog.json`, with the default edition first and a `home.md` in every edition. Mark historical editions `archived` and record the source commits for imported snapshots. Use Markdown links to sibling articles with their slug (`registration#data-pack-registries`) and keep archived articles intact except for corrections like broken links.

## Development and publishing

Use Node.js 24 and the pnpm version pinned in `package.json`. Run `pnpm install --frozen-lockfile`, then `pnpm serve` for development, `pnpm lint` for ESLint, and `pnpm build` for a production build. After adding or editing wiki Markdown, rerun `pnpm wiki:compile` in development or restart `pnpm serve`.

The production build compiles wiki Markdown and prerenders the site, including the generator and catalogue layouts. The browser still fetches repository data and template archives from their original APIs. There is intentionally no build-time catalogue snapshot to go stale, no need to give the build API credentials, and no server runtime. Existing `/#/generator`, `/#/versioning`, and `/#/mods` links redirect to the equivalent paths.

The Pages workflow publishes `dist/crystalnest/browser/` with the custom domain and a static `404.html` fallback. To switch from the old checked-in `docs/` output, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Keep the existing Cloudflare routing for `/api/workers/*`; Pages does not serve those endpoints.

The production build serves English at `/` and Italian at `/it/`, with a switch between them. The Angular development server serves one locale at a time at `/`: use `pnpm serve` for English or `pnpm serve:it` for Italian. Migrated wiki text and live catalogue descriptions remain in their source language. After changing translatable text, run `pnpm wiki:compile` and `pnpm ng extract-i18n --output-path .angular --out-file messages.en.json`, then update `src/locale/messages.it.json`. A production build fails if an Italian translation is missing.

## State management

The app uses NgRx SignalStore with the Events plugin for reducers and side effects. Core state is shared across the app; the generator and mods stores are scoped to their lazy routes.

## Platforms & Support

<a href="https://crystalnest.it"><img alt="Crystal Nest Website" src="https://raw.githubusercontent.com/crystal-nest/mod-fancy-assets/main/crystal-nest/pic512.png" width="14.286%"></a><a href="https://discord.gg/BP6EdBfAmt"><img alt="Discord" src="https://raw.githubusercontent.com/crystal-nest/mod-fancy-assets/main/discord/discord512.png" width="14.286%"></a><a href="https://www.patreon.com/crystalspider"><img alt="Patreon" src="https://raw.githubusercontent.com/crystal-nest/mod-fancy-assets/main/patreon/patreon512.png" width="14.286%"></a><a href="https://ko-fi.com/crystalspider"><img alt="Ko-fi" src="https://raw.githubusercontent.com/crystal-nest/mod-fancy-assets/main/kofi/kofi512.png" width="14.286%"></a><a href="https://github.com/Crystal-Nest"><img alt="Other projects" src="https://raw.githubusercontent.com/crystal-nest/mod-fancy-assets/main/github/github512.png" width="14.286%"></a><a href="https://modrinth.com/organization/crystal-nest"><img alt="Modrinth" src="https://raw.githubusercontent.com/crystal-nest/mod-fancy-assets/main/modrinth/modrinth512.png" width="14.286%"></a><a href="https://www.curseforge.com/members/crystalspider/projects"><img alt="CurseForge" src="https://raw.githubusercontent.com/crystal-nest/mod-fancy-assets/main/curseforge/curseforge512.png" width="14.286%"></a>

[![Bisect Hosting](https://www.bisecthosting.com/partners/custom-banners/d559b544-474c-4109-b861-1b2e6ca6026a.webp "Bisect Hosting")](https://bisecthosting.com/crystalspider)

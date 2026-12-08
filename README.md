<p align="center">
  <img src="images/og-image.jpg" alt="Strawberry Productions: if you can dream it, we can build it." width="720">
</p>

# Strawberry Productions

**If you can dream it, we can build it.**

Strawberry Productions is a Minecraft Bedrock creator studio. We make addons, maps, texture packs and game assets,
from anime crossovers to prehistoric creatures and time travel.

**Live site:** <https://masteraatib.github.io/strawberry-productions/>
&nbsp;|&nbsp; **Discord:** <https://discord.gg/cywgrpgDGQ>

## What we make

| Project | Type | Page |
| --- | --- | --- |
| Genshin X Craft | Addon | [View](pages/genshin_x_craft.html) |
| Coldwheels | Addon | [View](pages/coldwheels.html) |
| Beyblade Classic | Addon | [View](pages/beyblade.html) |
| Elemental Spin Tops (Anime) | Addon | [View](pages/elemental-beyblade.html) |
| Answer to Extinction | Addon | [View](pages/answer-to-extinction.html) |
| Time Machine | Addon | [View](pages/time-machine.html) |
| Starter House | Map | [View](pages/starter_house.html) |
| Tournament of Power | Map | [View](pages/top.html) |
| Tournament of Power RP | Resource pack | [View](pages/tournament-of-power-rp.html) |
| TYBW RP | Resource pack | [View](pages/tybw-rp.html) |
| Player like NPC | Texture pack | [View](pages/player-like-npc.html) |

We also run the **Strawberry Asset Hub**, a small store of game-ready assets such as 2D animations, weapons,
backgrounds and icons: [store](pages/store.html) and [explore](pages/explore.html).

## About this website

This is the main Strawberry Productions website. It is a static site (plain HTML, CSS and JavaScript), so it needs
no build step and is hosted on GitHub Pages.

- `index.html` is the home page, with a searchable grid of every project.
- `pages/` holds one page per project, plus the Asset Hub pages.
- `images/` holds the logos, favicons, thumbnails and the shared social preview image (`og-image.jpg`).

### Run it locally

```bash
git clone https://github.com/MasterAatib/strawberry-productions.git
cd strawberry-productions
python3 -m http.server 8000   # then open http://localhost:8000
```

### Adding a new project

1. Copy an existing page in `pages/` (for example `pages/genshin_x_craft.html`) and edit the text, images and download link.
2. Add a card for it in the grid in `index.html`. The `data-title` and `data-desc` attributes feed the search box.
3. Copy the `<!-- SEO:START -->` ... `<!-- SEO:END -->` block from another page into the new page's `<head>` and update
   its title, description and URLs. Every page uses the same favicon and the same social preview image.

## Links and sharing

Every page carries a favicon and Open Graph / Twitter Card tags that use the same preview image, so links look
the same on Discord, X, WhatsApp, Telegram and other apps. After changing `images/og-image.jpg`, social apps may
cache the old preview for a while.

## Legal

Our addons are fan-made and are not affiliated with or endorsed by Mojang, Microsoft or any of the franchises they
are inspired by. All rights to those franchises belong to their owners. Unless a page says otherwise, Strawberry
Productions content is All Rights Reserved: please share links to the pages instead of re-uploading the files.

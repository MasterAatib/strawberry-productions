/* =====================================================================
   Strawberry Productions — Extension.js
   ---------------------------------------------------------------------
   This file controls EVERY project shown on Extension.html:
     • the cards (title, description, image, link)
     • the ⬇️ download and 🌟 star numbers on each card
     • what the search box and the sort buttons work on
   Extension.html itself never needs editing to add or remove a project.

   HOW TO ADD A PROJECT
     Copy one block between { ... }, paste it after the last one (don't
     forget the comma between blocks) and change the values.

   HOW TO UPDATE DOWNLOADS / STARS
     Change the numbers (plain numbers: 10400 shows as "10.4 K").

   HOW TO REMOVE A PROJECT
     Delete its whole { ... } block (and its comma).

   FIELDS
     id           unique, lowercase, no spaces (e.g. "money-system")
     title        name shown on the card
     description  short text under the title
     image        picture for the card; any size, it is cropped to 16:9
     link         where "View Extension" goes (a page on this site, or a full https:// link)
     downloads    number            (optional: leave out and the card shows no number)
     stars        number (likes)    (optional)
     button       optional text for the button, default "View Extension"

   The first project is shown first under "Recommended".
   ===================================================================== */

(function () {
  'use strict';

  var EXTENSIONS = [

    // ⚠️ SAMPLE ENTRIES — delete these two blocks and add your real projects.
    {
      id: 'wind-glider',
      title: 'Genshin Impact Wind Glider Elytra Pack',
      description: 'Genshin Impact Wind Glider Textures for Minecraft Bedrock.',
      image: 'https://media.forgecdn.net/attachments/737/241/08_17_2023_01_05_16_402_2.png',
      link: 'https://www.curseforge.com/minecraft-bedrock/addons/genshin-impact-wind-glider-elytra-pack-bedrock',
      downloads: 6986,
      stars: 117
    },
    {
      id: 'baron-bunny',
      title: 'Baron impact',
      description: 'This addon focuses on adding features from Genshin impact into minecraft bedrock.',
      image: 'https://media.forgecdn.net/attachments/1747/759/mcpedl-png.png',
      link: 'https://www.curseforge.com/minecraft-bedrock/addons/baron-impact',
      downloads: 450,
      stars: 2
    }

  ];


  /* ===================================================================
     Everything below makes the list above appear on the page.
     You normally never need to touch it.
     =================================================================== */

  var grid = document.getElementById('addonGrid');
  var noResults = document.getElementById('noResults');
  if (!grid || !noResults) return;

  var seen = {};
  var valid = [];
  EXTENSIONS.forEach(function (p, i) {
    if (!p || !p.id || !p.title) {
      console.warn('Extension.js: project #' + (i + 1) + ' needs an id and a title, skipped.');
    } else if (seen[p.id]) {
      console.warn('Extension.js: duplicate id "' + p.id + '", skipped.');
    } else {
      seen[p.id] = true;
      valid.push(p);
    }
  });

  // The page's search/sort script reads the numbers from window.ADDON_STATS
  var stats = window.ADDON_STATS = window.ADDON_STATS || {};

  function isExternal(url) { return /^https?:\/\//i.test(url); }

  function make(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  valid.forEach(function (p, index) {
    if (p.downloads !== undefined || p.stars !== undefined) {
      stats[p.id] = { downloads: p.downloads, stars: p.stars };
    }

    var card = make('div', 'addon-card');
    card.setAttribute('data-id', p.id);
    card.setAttribute('data-title', p.title);
    card.setAttribute('data-desc', p.description || '');

    var img = document.createElement('img');
    img.src = p.image || 'images/strawberryicon.png';
    img.alt = p.title;
    if (index >= 3) img.loading = 'lazy';

    var body = make('div', 'card-content');
    body.appendChild(make('h3', null, p.title));
    body.appendChild(make('p', 'description', p.description || ''));

    var btn = make('a', 'view-btn', p.button || 'View Extension');
    btn.href = p.link || '#';
    if (isExternal(p.link || '')) {   // full https:// links open in a new tab
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
    }
    body.appendChild(btn);

    card.appendChild(img);
    card.appendChild(body);
    grid.insertBefore(card, noResults);   // cards go before the "no results" note
  });

  window.EXTENSIONS = valid;   // handy for debugging in the browser console
})();

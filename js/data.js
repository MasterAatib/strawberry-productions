/* =====================================================================
   Strawberry Productions — addon stats (edit this file by hand)
   ---------------------------------------------------------------------
   index.html reads EVERY download / star number from this file:
     • the ⬇️ and 🌟 pills on each addon card
     • the "Most downloaded" and "Most liked" sorting

   HOW TO UPDATE
     1. Change the numbers below (plain numbers, no commas, no "K").
        Example: 10400 is shown on the card as "10.4 K".
     2. Save, commit, push. GitHub Pages does the rest.
        (If you don't see the change, hard-refresh: Ctrl+F5.)

   HOW TO ADD A NEW ADDON
     1. On the card in index.html, add  data-id="my-new-addon"
     2. Add a line here with the same id:
          "my-new-addon":  { downloads: 0, stars: 0 },

   • A card with NO line here simply shows no pills (and counts as 0
     when sorting). That is why "beyblade-classic" is commented out
     below — it has no CurseForge project. Remove the // to show pills.
   • Keep the commas and the quotes exactly as they are.
   ===================================================================== */

window.ADDON_STATS = {
  // id (matches data-id on the card)    downloads    stars (likes)
  "genshin-x-craft":         { downloads: 11694,   stars: 52 },  // Genshin X Craft
  "coldwheels":              { downloads: 6761,    stars: 6  },  // Coldwheels
  "starter-house":           { downloads: 22148,   stars: 5  },  // Starter House
  "tournament-of-power":     { downloads: 33832,   stars: 15  },  // Tournament of Power (map)
  "beyblade-classic":        { downloads: 1,       stars: 5  },  // Beyblade Classic (no CurseForge project)
  "tybw-rp":                 { downloads: 1177,    stars: 0  },  // TYBW RP
  "answer-to-extinction":    { downloads: 5307,    stars: 10  },  // Answer to Extinction
  "player-like-npc":         { downloads: 12163,   stars: 20  },  // Player like NPC
  "time-machine":            { downloads: 4740,    stars: 1  },  // Time Machine
  "elemental-spin-tops":     { downloads: 23388,   stars: 38  },  // Elemental Spin Tops (Anime)
  "tournament-of-power-rp":  { downloads: 113365,  stars: 11  }   // Tournament of Power RP
};

# How Draft Coach works

[README](../README.md) · [Set data](sets.md) · [Release checklist](releases.md)

The browser runs the entire app. GitHub Pages serves static files from the repository root. There is no application server, database or runtime package manager. Keep asset paths relative so the site works under `/draft-coach/` and on a local server.

| File | Responsibility |
| --- | --- |
| [index.html](../index.html) | Page structure, card dialogue, install metadata, footer and versioned asset links. Loads set data before application logic. |
| [styles.css](../styles.css) | Touch controls, safe areas, one or two columns, reduced-motion styles and responsive breakpoints. |
| [mh2.js](../mh2.js) | Colour labels, archetypes, recommended cards, print identifiers and rarities. |
| [app.js](../app.js) | State validation, calculators, rendering, card previews, thumbnail download and worker registration. |
| [service-worker.js](../service-worker.js) | Offline installation, request handling, image caching and removal of old app caches. |
| [manifest.webmanifest](../manifest.webmanifest) | Standalone launch, relative scope, colours and icons. The 180 px Apple icon and 192/512 px PNGs live at the root. |

## Interaction and storage

On load, `loadState()` reads and validates JSON from `localStorage` under **`mh2.notes.1`**. Missing or invalid values fall back to defaults. `data()` creates entries for previously unused pairs. `save()` writes the whole state after changes. Storage failure displays a warning. The in-memory session can still be used.

Example saved state for Rakdos on the Deck check tab

```json
{
  "pair": 0,
  "tab": 1,
  "photos": false,
  "counts": {
    "BR": {
      "deck": [15, 6, 4, 5, 4, 5],
      "mana": [17, 10, 8, 1],
      "early": [true, false]
    }
  }
}
```

- `pair` is the **index in decks**. Tabs are 0 Guides, 1 Deck check and 2 Lands.
- `counts` uses pair IDs. Deck values follow the target order plus the appended cheap-creature count. Values are integers from 0 to 40.
- `mana` means total lands (1–40), first and second colour symbols (0–99 each), then dual lands (0–total). `early` follows the same colour order.
- Browser storage is origin-scoped. A path on a shared GitHub Pages origin does not isolate local storage. Keep keys unique and never put credentials or player secrets in storage or committed files.
- Numeric typing and buttons share `setCount()`. During edits, `render(editing)` replaces only the relevant feedback or land output. Preserve the input node and focus when changing this code. When entering 18 total lands, the temporary 1 should not permanently discard existing duals.

## How to interpret the calculations

### Deck check

The first number in each target range is the displayed minimum. With target 6, counts of 6 or more are sufficient, 4–5 could use more and 0–3 show the shortfall. In general the amber band is a gap of at most one third of the target, rounded up. Above-target values never trigger an excess warning. These are independent role counts, not a deck validator.

### Mana split

For total lands T, duals D and symbols A and B, `lands()` returns no recommendation if both symbol counts are zero. Otherwise it reserves T − D basic slots and calculates the initial first-colour basic count as

```text
round((T + D) × A / (A + B) − D)
```

A dual contributes two sources and occupies one slot. The function aims for 7 sources for each represented colour, 8 when marked early, and 0 for an absent unmarked colour. Subtract D from each floor, with a minimum of zero. Clamp the initial count to respect both floors. When there are too few slots, split them proportionally to the remaining floors. Give all remaining basics to the second colour. Ties in rounding favour the first colour.

`warn()` highlights low source counts and tapped-dual risks. The thresholds are practical defaults. They do not guarantee an untapped land on turn one or enough matching sources for a double cost.

## Offline behaviour

1. On HTTPS or loopback, the app registers the worker relative to its own directory. Installation fetches the core page, versioned CSS and scripts, manifest and icons together. A failed core fetch can prevent installation.
2. The worker activates immediately and claims clients. It removes prior caches whose names start with `draft-coach-shell-`. It serves the scoped root and `index.html` from the cached entry page. Exact asset URLs are cache-first.
3. Scryfall small and normal card images use a separate `draft-coach-images-1` cache. Successful image responses can be reused. The optional download checks existing entries, requests missing thumbnails sequentially and can resume after interruption. Normal-size images are only requested on demand.
4. The footer reports worker readiness after a wait of up to 15 seconds. It does not verify every image. The app checks for worker updates when returning to the foreground after five minutes between checks. An already-open page keeps running its loaded code until reopened or refreshed.

Cache Storage and local storage are separate. Do not clear all website data to resolve a stale build if a player needs to keep counts. See [troubleshooting](releases.md#troubleshooting).

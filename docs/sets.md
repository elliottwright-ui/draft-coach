# Maintaining a draft set

[README](../README.md) · [Architecture](development.md) · [Tests](releases.md)

Version 1.1.0 supports **Modern Horizons 2 only**. The examples below describe the existing format. Multi-set support would require code changes.

## MH2 reference

| ID | Pair | Strategy |
| --- | --- | --- |
| BR | Rakdos | Madness |
| RW | Boros | Modular |
| WU | Azorius | Affinity |
| UB | Dimir | Discard and cycling |
| RG | Gruul | Storm |
| GW | Selesnya | +1/+1 counters |
| WB | Orzhov | Reanimator |
| UR | Izzet | Delirium |
| BG | Golgari | Squirrels and sacrifice |
| GU | Simic | Tokens |

The ID order is significant. For example, BR puts black first in the land calculator. Renaming it to RB would break saved lookups and reverse the colour order.

## Editing recommendations

[Explore the current data](../mh2.js). Each row in `decks` contains these seven fields, in order.

| Index | Field | Example or format |
| --- | --- | --- |
| 0 | Pair ID | `BR` |
| 1 | Guild | `Rakdos` |
| 2 | Theme | `Madness` |
| 3 | Plan | A short explanation of how to win |
| 4 | Trap | A practical warning |
| 5 | Commons and uncommons | Names separated by a vertical bar |
| 6 | Targets | Label and range separated by a colon, entries separated by a vertical bar |

1. Edit field 5 for commons and uncommons, or `rares[id]` for rares and mythics. A card may appear in several pairs.
2. Add the exact same name to `cardInfo`. Each value is a two-element array containing a Scryfall **printing** UUID and one of `C`, `U`, `R` or `M`. Use the printing from the draft set. An Oracle ID identifies the card across editions and will not produce the expected image.
3. Check punctuation carefully, especially curly apostrophes. Keep only one metadata entry per name. Remove unused entries once no pair references them, since the thumbnail download includes **every** entry.
4. Open the guide and test the list, small thumbnail and full card. Check the Deck check tab too. The current image helper requests the front face only.
5. Review `difficulty` and the appended cheap-creature target in [app.js](../app.js). These are still defined in code. Unlisted pairs default to Moderate and four cheap creatures.

The current renderer inserts trusted, repository-authored strings into HTML. Escape text and attributes or build DOM nodes with `textContent` before accepting untrusted data. The current delimiter format also needs changing if a name or label contains its separator.

## Protect existing counts

The app saves deck counters **by position**. For BR the order is creatures, early plays, removal, discard outlets, madness cards, cheap creatures. Even appending a target to the range string moves the final cheap-creature counter. Keep the order unchanged or migrate old arrays explicitly. Reordering the deck list also changes the saved pair index.

## When adding another set

A suggested sequence for a future release

1. Move the set name, code, difficulty and cheap-creature goals into a set definition. Use stable IDs for pairs and roles. Key image metadata by printing ID if two sets contain the same name.
2. Keep the existing MH2 state intact. Use a separate namespaced storage key per set and schema version. If changing the MH2 schema, read the old state, map values by the old order and verify the new save before retiring the old key.
3. Decide whether the format actually uses two-colour pairs. The current selector and mana tool assume two colours. Review those assumptions before supporting a three-colour or heavily colourless set.
4. Update the visible set label and offline file list. Limit optional downloads to the selected set. Recheck switching sets, returning to MH2, offline launch and upgrades from an existing save.

## Editorial sources

Use [Wizards’ release notes](https://magic.wizards.com/en/news/feature/modern-horizons-2-release-notes-2021-06-04) for mechanics and the [official card gallery](https://magic.wizards.com/en/news/card-image-gallery/modern-horizons-2-card-image-gallery) for the set. Check printing IDs against [MTGJSON identifiers](https://mtgjson.com/data-models/identifiers/) and [Scryfall](https://scryfall.com/sets/mh2).

The strategy review drew on [Draftsim](https://draftsim.com/mh2-draft-guide/), [Star City Games](https://articles.starcitygames.com/magic-the-gathering/select/the-major-archetypes-of-modern-horizons-2-draft/) and [Reid Duke’s mana-base guidance](https://magic.wizards.com/en/news/feature/building-mana-base-2014-11-24). Difficulty, card priorities and numerical targets are coaching judgements. They have not been calibrated against a dataset of winning decks.

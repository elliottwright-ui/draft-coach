# Changelog

Changes are grouped by public milestone. See the [commit history](https://github.com/elliottwright-ui/draft-coach/commits/main/) for individual changes.

## 1.3.1

- Simplified Keywords to three to five terms for the selected pair. Removed search and the full glossary view.

## 1.3.0

- Added a searchable offline Keywords tab with colour-pair shortcuts, tokens and rules reminders.

## 1.2.2

- Added short counting instructions to every Deck check counter across all ten MH2 colour pairs.

## 1.2.1

- Scale rounded corners with card size to hide white edges in the viewer, guide thumbnails and land results.

## 1.2.0

- Added colour pair accents, mana symbols, illustrated strategy panels with artist credits and numbered guide footers.
- Added basic land images next to calculated quantities and expanded optional offline image saving.
- Kept saved counts and calculator defaults unchanged.

## 1.1.5

- Added the [MH2 set symbol](https://svgs.scryfall.io/sets/mh2.svg) to the header and recommended cards. Rarity letters remain visible alongside the colour-coded symbols. The embedded artwork works offline.

## 1.1.4

- Keep card previews within the screen's safe area and centre the Close button below the card so it stays clear of side status icons.

## 1.1.3

- The page follows your finger and reveals a progress ring. Release a full pull to check for updates. The page stays open if the app is current.

## 1.1.2

- Pull down at the top of a tab to check for updates and reload. Offline, the current session stays open.

## 1.1.1

- Centre card previews in the visible screen and keep the list in place while a preview is open. Closing the preview restores focus and position to the tapped card.

## [1.1.0](https://github.com/elliottwright-ui/draft-coach/commit/31ad44aa67e5543362b2cbdbce3850ce5a9c4b8c)

- Added offline launch for the guides and calculators, a web app manifest, install icons and an offline status footer.
- Added caching for viewed cards and an optional resumable download for 90 thumbnails.
- Restored the last tab and image preference. Validated saved counts while retaining the existing MH2 storage key.
- Improved counter updates, touch feedback, reduced-motion support and scroll handling during resizing.
- Split the original page into HTML, styles, set data, application logic and a service worker.

## [Earlier MH2 releases](https://github.com/elliottwright-ui/draft-coach/commits/866801e927b29e8be6a746afd97e67e3d282c557/)

- Introduced the ten colour-pair guides, deck counters and two-colour basic land calculator.
- Added the Draft Coach logo, two-column layout and direct numeric entry.
- Expanded card recommendations to include rares and mythics, optional images and large previews.
- Added difficulty labels, cheap-creature goals, flexible shortage feedback and early-colour preferences.

<img src="apple-touch-icon.png" width="76" height="76" alt="Draft Coach logo">

# Draft Coach

A mobile draft companion for **Magic: The Gathering — Modern Horizons 2 (MH2)**. Check your picks between packs, then use the same counts to build a 40-card deck. No sign-in, server-side deck storage or AI calls.

**[Open Draft Coach](https://elliottwright-ui.github.io/draft-coach/)** · [Development guide](docs/development.md) · [Adding a set](docs/sets.md) · [Testing and releases](docs/releases.md) · [Changelog](CHANGELOG.md)

## Before a draft

1. Open the app while online. On iPhone, use Safari → Share → **Add to Home Screen** and open the new icon.
2. Check the footer **inside the app you plan to use**. Wait for **Guides & calculators ready offline**.
3. Optionally tap **Save images offline** on Wi-Fi. This saves the 90 small MH2 images, 10 guide illustrations, five basic lands and five mana symbols. Full-size cards are fetched individually when opened.
4. Try closing and reopening in airplane mode. Check that your guide and counters return. Reset any practice counts before drafting.

Share the same link with the whole pod. Each player can use a separate device without joining a room or sharing a deck. Check with the organiser before using electronic notes at an event.

**Refresh on a phone** — Scroll to the top, pull the page down until the gold ring fills, then let go. It spins while checking for updates. Saved counts stay on your device. If you are offline, the current version stays open.

## At the table

| Tab | How to use it |
| --- | --- |
| **Guides** | Tap the colour pair to switch strategies. Read the plan and common trap, check rough targets, then browse the recommendations. Tap a name or thumbnail for a larger card. |
| **Deck check** | Count cards you expect to play. Type a number or tap −/+. One card can fill multiple roles, so the counters do **not** add up to deck size. Treat shortages as prompts, especially between packs. |
| **Lands** | Enter the total number of lands, coloured symbols on your spells and the number of duals that produce both colours. Tick colours needed by turn two. The result tells you how many **basics to add**. |
| **Keywords** | Tap a term for a short definition. The top picks follow your colour pair. Search all groups by name or definition, including tokens and common mistakes. Works offline. |

**Example** — With 17 lands, 10 black symbols, 8 red symbols and one black/red dual, add **9 Swamps and 7 Mountains**. That makes 17 lands and gives 10 black sources and 8 red sources. The dual occupies one slot. Check tapped lands and double-colour costs by hand.

The guides cover all ten pairs. Card recommendations and difficulty labels are editorial judgements. The calculator assumes two main colours, basics and on-colour duals. It does not model splashes, mana creatures or the probability of casting individual spells.

## What gets saved

Deck and land counts are separate for each colour pair. The app also remembers your last tab, colour pair and image preference. Changes save automatically in the current browser or installed app. **Reset deck counters** and **Reset land counters** affect only that calculator for the selected pair. A new draft does not clear previous counts.

- No cross-device sync or backup. Clearing site data, private browsing, uninstalling or device storage pressure can remove data. Browser and Home Screen storage may be separate.
- Tabs sharing the same storage can overwrite each other. Use separate devices or browser profiles for different players.
- GitHub Pages serves the public app. Images and mana symbols come from Scryfall. Opening a guide loads its artwork automatically. Google Fonts serves Cinzel for headings, with a local fallback offline. Image requests can reveal which cards were requested to the image host. The app does not submit counters or deck lists to either service.

## Run locally

Clone the repository and start a static server from its root. With Python 3 installed, run

```sh
git clone https://github.com/elliottwright-ui/draft-coach.git
cd draft-coach
python -m http.server 8000 --bind 127.0.0.1
```

On Windows, use `py -3` in place of `python` if needed. Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). There is no build step, package installation or API key. Opening the HTML file directly will not test offline installation.

## Credits

Draft Coach is an unofficial fan project. Magic: The Gathering and card imagery belong to Wizards of the Coast. Card images are served by [Scryfall](https://scryfall.com/sets/mh2). [MTGJSON](https://mtgjson.com/) supplied printing identifiers and rarity data. See the [set guide](docs/sets.md) for strategy references and review criteria.

## Keyword reference

The summaries in `keywords.js` are quick reminders for MH2. Refer to the [set release notes](https://magic.wizards.com/en/news/feature/modern-horizons-2-release-notes-2021-06-04) and [Magic rules](https://magic.wizards.com/en/rules) for full rulings.

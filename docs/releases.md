# Testing and releasing Draft Coach

[README](../README.md) · [Architecture](development.md) · [Set data](sets.md)

## Local checks

Start the [local server](../README.md#run-locally) and use a test browser profile. The checklist is manual. No test runner or dependencies are required.

**For an existing install**, use the same origin and port before and after a change. **For a clean install**, use a fresh browser profile. A previously installed worker can keep serving old files during development. Bypass the service worker in browser developer tools for quick visual edits, then turn bypass off to test offline behaviour.

| Check | Expected result |
| --- | --- |
| Visit all ten pairs and all three tabs | Correct colours, strategy, card groups and counters. No missing metadata or script errors. |
| Type 15 creatures, press + then − | 16 then 15. Typing keeps focus. A tap does not rebuild the gallery. |
| Enter 3 duals, then replace total lands with 18 | The final dual count stays at 3. Lowering the total to 2 limits duals to 2. |
| Switch pair and return, close and reopen | Each pair retains its own counts. Last tab, selected pair and image preference return. |
| Reset only the deck for one pair | Other pairs and that pair’s land inputs are unchanged. |
| Open another browser profile | The first player’s counts are absent. |
| Block image requests | Names, guides and calculators still work. A failed full-size image gives a message. |
| Resize from 382 × 580 to 669 × 825 and 951 × 543 | A compact layout becomes two columns without horizontal overflow. Check focus and scroll position on a real device too. |

### Land calculator regression examples

Inputs are listed in display order. The last column excludes duals.

| Total lands | Symbols A / B | Duals | Need early | Basics A / B |
| --- | --- | --- | --- | --- |
| 17 | 0 / 0 | 0 | Neither | Prompt for symbols |
| 17 | 10 / 8 | 1 | Neither | 9 / 7 |
| 17 | 16 / 7 | 0 | Neither | 10 / 7 |
| 17 | 16 / 7 | 0 | Both | 9 / 8 |
| 17 | 0 / 5 | 0 | Neither | 0 / 17 |
| 17 | 8 / 8 | 17 | Both | 0 / 0 |

For every split, both basic counts must be nonnegative integers and their sum plus duals must equal the selected land total.

### Offline and upgrade checks

1. Start online. Wait for the footer to confirm readiness. Open one full-size card, then close it.
2. Start the thumbnail download, interrupt it and resume. Verify completion. Test with images hidden as well.
3. Close the app, disable the network and reopen from the Home Screen. Change a count and restart again. Verify saved values, thumbnails and the previously opened card. A full-size image that was never cached may be unavailable.
4. Restore connectivity. Test a build with a newer shell version on the same origin. Let the new worker activate, then reopen. Confirm the new footer version and the old counters. Check a stored MH2 deck from the previous release, not just an empty profile.

Browser simulation cannot establish how a physical iPhone will handle installation, storage eviction, keyboard placement or folding. Test those on the device before relying on it at a venue.

## Publishing an app release

GitHub Pages publishes the root of `main`. Work in a branch for review. Deploy related assets together so the new worker does not install a partially updated shell.

1. Update the [changelog](../CHANGELOG.md). Choose a release version, for example `1.1.1`.
2. In [index.html](../index.html), update the visible footer version and all three `?v=` asset URLs. In [service-worker.js](../service-worker.js), change the shell version and match those URLs exactly in `files`. Keep the worker URL stable. Include new files required for offline startup.
3. Preserve the image cache and storage key across ordinary releases. If changing the image cache name, coordinate both the worker and [app.js](../app.js). Plan a migration for saved data changes.
4. Run the checks above. Review the diff and merge to `main`. For documentation-only edits, skip app and cache version changes.
5. Watch [GitHub Actions](https://github.com/elliottwright-ui/draft-coach/actions) for a successful Pages deployment. Check the [public site](https://elliottwright-ui.github.io/draft-coach/) in both a clean profile and an existing installation. Test offline again.

**Rollback** — Revert the affected change in Git, then publish the known-good code with a fresh shell version and matching asset URLs. Verify existing saves before releasing a rollback that touches storage.

## Troubleshooting

| Symptom | First steps |
| --- | --- |
| Old version still showing | Check the deployment, reopen online and look at the footer. A worker may install while the old page remains open. Reopen once more after the update notice. |
| Offline setup unavailable | Check HTTPS or loopback, storage access, worker registration and the network responses for every core file. Verify exact case and query strings. |
| Thumbnail download interrupted | Reconnect, check available storage and tap Resume. The app skips cached entries. |
| Counts appear to be missing | Check the colour pair, browser profile, installation and origin. Avoid clearing site data. There is no server copy to restore. |
| Storage warning | Keep the app open and record important counts elsewhere before closing. |

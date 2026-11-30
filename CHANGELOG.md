# PuntoPunto — Change log (English)

[Italiano](CHANGELOG_IT.md)

## 30 November 2026 · Bilingual Stitch Studio landing

The project homepage now opens the [English landing](https://sandbox1115.github.io/PuntoPunto/en/); **Open the stitch tracker** takes the visitor to the [editor](https://sandbox1115.github.io/PuntoPunto/editor.html). English and Italian have separate indexable pages, reciprocal language links and a sitemap. The sample animation, DMC thread key and eight expandable FAQs introduce both OXS tracking and manual PDF digitization. The standalone edition opens directly in the editor.

## v0.9.8.8.23.2.1 — 11 November 2026 (OXS mobile/touch usability; published)

- The OXS thread and stitch-type selector appears only in **Edit** mode, freeing canvas space while marking or navigating.
- Consolidated Aida fabric and appearance controls in a single **View** dialog, without changing saved display preferences.
- Added a discoverable mobile **Wide view** and corrected the bottom **Pattern** action to open that view, with a clear Exit control.
- OXS completion now requires a discrete tap/click; dragging pans the canvas without accidentally marking several stitches. Pinch-to-zoom, overlap selection, keyboard input and editor paint/erase gestures are preserved.
- Original PuntoPunto logo, Lora/Alegreya Sans fonts, PDF tools, DMC catalogue, saved project formats and private local processing are unchanged. Release QA and privacy scans performed before deployment.

## v0.9.8.8.23.1 — 10 November 2026 (GitHub Pages release)

- Integrates the reviewed 22.x/23 responsive craft redesign: cream/burgundy surfaces, floral accents, smartphone dock, tablet layout and wide desktop panels. The PuntoPunto name and logo geometry are retained; Privacy and Licenses use the shared design.
- Adds optional Aida fabric and crossed-thread rendering in OXS and manually assigned PDF stitches, with locally saved appearance preferences. Existing 21.3 PDF bulk operations, undo, mobile file menu and project formats remain available.
- Uses Lora for headings and Alegreya Sans for body text, controls and canvas labels, preserving established font sizes, weights, line heights and spacing. Original licensed fonts are served from this site, without a third-party font service.
- Separates the Pages runtime from repository-only QA, documentation and release tooling. Offline payloads, review reports, screenshots and local test pages are excluded from the web artifact. Build checks cover font integrity and distribution contents as well as existing regression tests.
- Updates bilingual guides, privacy implementation details, component attribution, release instructions and security notes. Publication authorized by the project owner; no personal contact details are added.

## v0.9.8.8.21.3 — 7 November 2026 (PDF bulk tools and mobile file menu; published)

- Added a clearly labeled **Fill uncolored cells with white** command to the manual PDF editor. With explicit confirmation it converts undefined and confirmed-empty cells into full-cross Snow White DMC B5200 assignments while preserving every previously colored stitch. The existing **Confirm remaining cells empty** command remains distinct, creating no stitches.
- Added per-thread **Manage** actions to replace a palette thread across all assigned cells with another existing thread, or remove the thread and return its cells to undefined. Replacement preserves stitch types and completion state; deletion clears completion for deleted stitches. To replace with a new DMC or custom thread, add it to the legend first.
- Added an **Undo last bulk action** safeguard, invalidated after subsequent individual edits or palette additions; existing PDF project JSON, progress JSON and OXS data formats are unchanged. All bulk actions pass codec normalization and the same autosave pipeline.
- On narrow displays, moved the header's Open OXS, Open PDF and PDF Project actions into a compact, accessible right-side dropdown with readable full labels and large touch targets. Prominent home-screen buttons remain in place.
- Extended offline/localization and regression tests. No changes to PDF.js, original DMC data, existing example files, or app telemetry. The two distributions passed the release quality checks; the owner approved publication on GitHub Pages on 7 November 2026.

## v0.9.8.8.21.2 — 2 November 2026 (PDF DMC names follow IT/EN; published)

- Fixed the PDF editor thread picker, selected-thread summary and added-thread legend to show Italian DMC descriptions in IT and original English DMC descriptions in EN, refreshing immediately when switching language.
- Added a local, non-official Italian description map for all 489 locked MakeBead DMC entries (CC BY 4.0), with accent-insensitive Italian searching in addition to code and original English-name search.
- Preserve stored/exported source names, DMC codes, HEX values, custom thread names and existing project data verbatim. No network translator, no changes to PDF.js, OXS serialization or browser storage.
- Added targeted tests for all catalog entries, language switching, searching and PDF editor display. This release was subsequently approved and deployed on GitHub Pages.

# PuntoPunto — Change log

## v0.9.8.8.21.1 — 2 November 2026 (OXS DMC English names and physical PDF grid dimensions; review candidate)

- Display canonical English DMC floss names in the OXS legend and overlapping-stitch chooser when EN is selected, using the already bundled DMC catalog. Italian remains the original OXS description; unknown/custom thread names are not translated. Searching matches the original and displayed names.
- Added an optional PDF grid setup by design dimensions in centimeters or inches and by fabric density (stitches/cm or fabric count/stitches/inch); the original columns × rows mode remains available.
- Derive integer grid counts using the dimensions and density, with explicit rounding, preview and warnings when the selected chart would produce visibly non-square cells. Verify the calculated grid against the printed PDF before confirming.
- Kept the existing grid crop editor and saved PDF/OXS/JSON schemas unchanged. A saved project restores its derived integer grid; physical measurements are not silently reinterpreted.
- Added focused IT/EN and physical-unit tests. PDF.js, the 489-color DMC dataset, thread RGB values, and existing user files remain unchanged.
- Offline and GitHub Pages candidates for review only; no publication is authorized yet.

## v0.9.8.8.21 — 30 October 2026 (final IT/EN localization review; not published)

- Introduced a complete, named IT/EN runtime message catalog with safe parameter substitution and DOM-bound refresh on language changes; no translation service or network access.
- Replaced mixed-language PDF digitization statistics, PDF pages and progress totals, PDF/OXS export verification, grid labels, legend tooltips and OXS project summaries with parameterized messages.
- Expanded the bilingual validation, import/export, recovery and catalog error dictionary. Preserved original pattern titles, filenames, DMC descriptions and custom thread names without translating user-provided content.
- Refreshes the open overlapping-stitch chooser when switching language while keeping independent completed states and the original plain completion marks.
- Added language regression tests for numerical values, errors, English/Italian round trips, DOM-bound tooltips and the two publishing formats.
- Review candidate only: GitHub Pages remains v0.9.8.8.20.2 pending owner authorization. PDF.js 6.4.299, DMC assets, OXS and JSON schemas, and project storage are unchanged.


## v0.9.8.8.20.2 — 30 October 2026 (complete overlapping-stitch chooser; published)

- Show every independent stitch belonging to the selected OXS cell, including both triangular halves from the same partstitch and an overlapping full cross.
- Distinguish the two triangular halves by their actual occupied position and thread color, without changing the original plain green completion marks.
- Display and refresh the completed/total count while the chooser stays open; each stitch retains its independent progress state.
- Maintain normal touch, mouse, keyboard and unfinished-filter selection; no changes to project storage formats, PDF.js or vendor assets.
- Prepared separate GitHub Pages and direct-file local distributions and published the reviewed release after explicit owner approval; automated QA includes the overlapping-stitch regressions.

## v0.9.8.8.20.1 — 30 October 2026 (OXS completion rendering hotfix, review only)

- Restored one original-style green checkmark in the OXS editor for single and overlapping stitches, replacing the inconsistent circular completion badges.
- Corrected Unfinished, thread and stitch-type filter visibility for completion overlays on overlapping cells.
- Prevented neighboring ornaments in the touch-selection index from being mistaken for stitches occupying the current cell during completion rendering.
- Added targeted automated tests. OXS/JSON formats, storage, PDFs, PDF.js, catalog and editing semantics remain unchanged.
- This build is for review and must not be published without approval.


## v0.9.8.8.20 — 30 October 2026 (quality infrastructure; published)

- Added a reproducible, offline-capable build process for GitHub Pages and a direct-file local package (self-contained PDF.js and DMC resources).
- Added automated integrity, syntax, link/HTML, static-security and basic behavior checks.
- Regenerate the file manifest and check the locked SHA-256 dependencies before packaging.
- Prepared an Actions-based deployment workflow that runs QA before upload and deploy; GitHub Pages must be set to **GitHub Actions** for this gate to be effective.
- No changes to OXS/JSON serialization, saving behavior, existing user projects or PDF.js dependency binaries.


## v0.9.8.8.19.1 — 28 October 2026 (complete Privacy translation; approved for publication)

- Provided independent, complete Italian and English Privacy documents, switching visibility with the IT/EN selector instead of translating legal paragraphs in fragments.
- Preserved both languages' six Privacy sections, GitHub hosting disclosures, attribution links and outstanding private-contact/controller notice.
- Aligned release version labels and metadata. No changes to PDF.js, project formats, stitch processing or browser storage.


English-language release history. The original full Italian development log is preserved in [CHANGELOG_IT.md](CHANGELOG_IT.md), without changing or discarding its entries. Unpublished intermediate builds were incorporated into later published releases as noted below.

## v0.9.8.8.19 — 28 October 2026 (IT/EN localization audit; approved for GitHub Pages publication)

- Complete and verify English-facing interface copy, tooltips, accessible labels, errors, status summaries and technical metadata.
- Normalize the public English documents while retaining a separate Italian user guide and complete historical Italian change log.
- Add language-specific tests and prevent mixed Italian/English output in updated paths; preserve OXS/PDF formats, privacy handling, user files, and PDF.js 6.4.299.
- The update was prepared on a separate review branch and approved by the owner for publication; the previous public version was v0.9.8.8.18.

## v0.9.8.8.18 — 28 October 2026 (UX and accessibility; published to GitHub Pages)

- Added keyboard navigation in the OXS grid: arrow keys, Shift+arrow keys to jump ten cells, Home/End, and Enter/Space to mark a stitch. Overlapping stitches still require an explicit choice.
- Improved visible focus indicators across links, buttons, menus, fields, and interactive areas; announced the active OXS cell in both languages.
- Synchronized sidebar `aria-expanded` states and the All colors `aria-pressed` state; promoted error announcements for assistive technology.
- Restored focus and trapped Tab navigation within the PDF setup and tutorial dialogs while retaining Escape behavior.
- Added reduced-motion support, forced-colors improvements, and larger key touch targets.
- No changes to OXS/JSON formats, progress backups, overlapping-stitch semantics, or PDF.js 6.4.299.

## v0.9.8.8.17.1 — 28 October 2026 (overlapping OXS completion marks; unpublished)

- Fixed completion indicators for a second overlapping stitch, even if another stitch is rendered later over the same square.
- At readable zoom levels, overlapping marks occupy distinct positions; at very low zoom one general completion indicator remains to prevent unreadable badges.
- No changes to stitch IDs, project formats, saves, PDF.js or the DMC catalog.

## v0.9.8.8.17 — 28 October 2026 (OXS editing improvements; unpublished)

- Added an OXS quick bar: active filters, unfinished-only mode, clear filters, undo the last marking gesture, and jump to the last worked stitch.
- Added mobile Chart and return-to-chart shortcuts for the Progress and Threads panels.
- Stored per-pattern viewport position, zoom, and last stitch separately in localStorage, without modifying exported projects or progress.
- Marking undo is not a persistent edit history and does not revert pattern edits.

## v0.9.8.8.16 — 28 October 2026 (mobile PDF workspace; unpublished)

- Added a wider PDF editing canvas on small phones, persistent quick tools and a separate thread picker.
- Placed secondary actions in a mobile menu while keeping Save project and zoom visible.
- A single-finger action commits on release; two-finger pinch/pan navigates without accidentally editing cells.
- Improved thread-selection flow, labels, touch targets and manual grid setup.
- No changes to project formats, imported data, PDF.js or export logic.

## v0.9.8.8.15 — 27 October 2026 (save and recovery reliability; unpublished)

- Validated checksums, structure and references before restoring OXS or PDF saves; tried the previous intact snapshot if the latest copy was damaged.
- Selected the newest valid PDF copy from IndexedDB or the local fallback, and prompted export of an external JSON backup when recovery was needed.
- Only acknowledged PDF saves after write confirmation, warned about pending writes and improved invalid-OXS recovery.
- Browser storage remains non-permanent; real-device HTTPS, file:// and interruption tests remain important.

## v0.9.8.8.14.1 — 27 October 2026 (translation corrections; unpublished)

- Translated two missing PDF labels: Normal view and Manual digitization and progress tracking are separate.
- Restored translation of the PDF subtitle after switching from an OXS project.
- No changes to the PDF.js engine, project content or saving behavior.

## v0.9.8.8.14 — 27 October 2026 (PDF.js migration; unpublished)

- Replaced PDF.js 3.11.174 with 6.4.299 and matched its ES module and worker, integrity-checked using SHA-256.
- Added bundled CMaps, standard fonts and WASM decoders for local and GitHub Pages delivery, without a CDN.
- Kept OXS formats, grid coordinates, saved projects and editor workflows unchanged.

## Earlier releases

| Release | Date | Summary |
| --- | --- | --- |
| 0.9.8.8.13 | 27 Oct 2026 | Stability and security hardening; same-origin assets, catalog checks and IndexedDB improvements |
| 0.9.8.8.12 | 27 Oct 2026 | Published touch-friendly Open OXS/Open PDF home controls |
| 0.9.8.8.11 | 2026 | Mobile OXS progress and thread panels |
| 0.9.8.8.10 | 2026 | Complete bilingual license and attribution page |
| 0.9.8.8.9 | 2026 | Two-finger OXS zoom/pan and focus mode |
| 0.9.8.8.8 | 2026 | Optional onboarding, clean home reset, mobile layout |
| 0.9.8.8.7 | 2026 | Guided return-to-home and safer project exit |
| 0.9.8.8.6 | 2026 | GitHub Issues as the public beta support channel |
| 0.9.8.8.5 | 26 Oct 2026 | GitHub Pages publication review and packaging checks |
| 0.9.8.8.4 | 23 Oct 2026 | Explicit OXS/PDF open actions and matching buttons |
| 0.9.8.8.3 | 23 Oct 2026 | Lightweight distribution and security hardening |
| 0.9.8.8.1 | 23 Oct 2026 | Initial bilingual UI and distinct stitch symbols |
| 0.9.8.8 | 23 Oct 2026 | Tester-driven layout and OXS/PDF improvements |
| 0.9.8.7 | 22 Oct 2026 | GitHub Pages preparation |
| 0.9.8.6 | 22 Oct 2026 | Privacy transparency |
| 0.9.8.4 | 22 Oct 2026 | PP identity and stabilization |
| 0.9.8.3 | 2026 | Cross-session save tests |
| 0.9.8.2 | 2026 | IndexedDB diagnostic corrections |
| 0.9.8.1 | 2026 | Post-installation diagnostics |
| 0.9.8 | 2026 | Local dependencies and data protection |
| 0.9.7 | 2026 | Overlapping-stitch selection |
| 0.9.6 | 2026 | Special stitches and regression testing |
| 0.9.5.1 | 2026 | OXS compatibility checks |
| 0.9.5 | 2026 | Stability and dependency installation |
| 0.9.2 | 2026 | DMC thread catalog and attribution |
| 0.9.1 | 2026 | Manual PDF digitization |

For the full original development notes, individual bug fixes, test procedures, limitations and all historical entries, see the [Italian change log](CHANGELOG_IT.md). The two logs are intentionally identified by language; no legacy notes have been deleted.

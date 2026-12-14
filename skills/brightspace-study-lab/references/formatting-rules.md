# Formatting rules

These are the fixes that had to be asked for on earlier builds. Treat each one as a requirement. The starter in `assets/starter/` already implements the interaction and layout ones; the writing and math ones are on you.

## Writing

- Plain words, short sentences, explained from zero. Define a term the first time it appears, in bold.
- No em dashes (—). Use a colon, a comma, parentheses, or a new sentence. En dashes only for ranges (11:30 AM – 12:20 PM, Ch 4–6).
- Middle dot `·` to join short labels ("Worked example · geometric sums", "Ch 2 · Thinking Like an Economist").
- Course-specific conventions stated once, early, in bold (e.g. "**log means log base 2** unless another base is written").
- Quote the course's own wording for rules and definitions when it matters for marks; paraphrase everything else.
- Every fact about the exam (date, time, room, weight, aids) comes from Brightspace. If it isn't posted, write "not posted yet" rather than guessing.
- Times always include the time zone in the data (`2026-10-26T11:30:00-04:00`), and are displayed in the course's local time with "ET"/"PT" etc.
- Footer: say what the content came from and that practice questions are original.
- **Only what's examinable, only what's worth writing down.** If the instructor says something is not tested (slide-only material, a skipped algorithm, "equations are not tested"), it is not in the notes or the questions. Cut filler: background, history, motivation paragraphs and restated summaries that a student wouldn't copy into their own notes. When asked to trim, go chapter by chapter and say what was cut.
- **Every question stands alone.** It will be shown shuffled in a drill or in "drill my misses", away from the notes. So the stem states the problem, the goal (what is being maximized, minimized, counted or scored), and every number it needs. Never "What's the optimal size?" without the problem it refers to. Quiz-break questions follow the same rule.
- **Item data goes in one labeled table**, never two parallel lists ("profits 10, 7, 4; weights 3, 2, 1"). Each row is one item with its name.
- **Worked examples and counterexamples follow one order:** (1) the goal in a box (what is scored, e.g. "the score is the *count*, length doesn't matter"); (2) the instance, drawn when it can be (timeline, graph, table); (3) what interacts (which intervals overlap, which edges matter); (4) the method step by step with its result; (5) a better solution and its score, if this is a counterexample; (6) why the method loses or why the answer is right, in a callout. DP examples also say what one table cell means before filling any.
- Name things by what they do, not by number ("closest pair by divide and conquer", not "Solution 4" or "ClosestPair1").
- Tag reference tables with what to do with them: **Memorize**, **Derive** (know how to rebuild it) or **Skim** (not tested directly).
- If the user gives their own recipe or method (e.g. their DP recipe: state, base case, choices, recurrence), use theirs everywhere in place of the slides' version.

## Math

Never let raw syntax reach the reader: no `^2`, `log_b`, `\frac`, `$...$`, `sqrt(`, `>=`, `!=`, `*` for multiplication.

- Light math (most courses): write real HTML. `n<sup>2</sup>`, `log<sub>b</sub> a`, `×`, `·`, `≤`, `≥`, `≠`, `≈`, `→`, `∈`, `Θ`, `√n`, `−` (U+2212 minus, not hyphen). Unicode superscripts (², ³, ⁿ) are fine for single characters.
- Fractions: `<span class="fr"><span>n(n+1)</span><span>2</span></span>` (stacked, in the starter CSS). Sums: the `.sm` stacked sigma. Don't write `n(n+1)/2` in teaching text.
- Equation chains: one step per line in an `.eqs` grid with a short reason under each step.
- Strings in JS data (questions, explanations) often contain `x^2` and `log_2 n`; the starter's `mathify()` converts `^` and `log_` in rendered text nodes (skips `pre`, `code`, inputs). Still prefer writing proper HTML in content.
- Heavy math (calculus, stats, matrices, long derivations): use MathJax `tex-svg` **published as a local file** (`tex-svg.js` copied into the artifact's files from the npm package `mathjax@3`), inline `\( \)` and display `\[ \]`. After rendering any dynamic content (question, card, lab readout), call `typeset(el)`; the starter's helper does `MathJax.typesetClear([el])` then `typesetPromise([el])`. Escape backslashes in JS strings (`'\\(\\dfrac{20}{80}\\)'`).
- Numbers: tabular figures (`font-variant-numeric: tabular-nums`) in tables, readouts and scores. Money as `$1,234.50`. Percentages with a space-free `%`.

## Code and pseudocode

- `pre.code` blocks with monospaced font, horizontal scroll (never wrap), `white-space: pre`, keywords in `<span class="kw">`, comments in `<span class="cm">`.
- One statement per line. Never chain statements with `;` on one line.
- Use the course's pseudocode style exactly (`:=` assignment, `for i := 1 to n do`, 1-indexed arrays) if that's what the slides use. Don't silently switch to Python.
- Inline code in `<code>` with `white-space: nowrap`. Escape `<` and `&` inside code in data strings.
- Math typesetting must skip code. Never turn `A[i]^2` in a code block into a superscript.

## Figures

- Use the course's real figures (slide diagrams, graphs, tables-as-images) extracted to WebP, not redrawn approximations, whenever a figure exists. Crop to the figure; drop slide chrome, logos and page numbers.
- Include **every** relevant figure, not a sample. Look at each slide page rendered as an image: many figures are drawn with vector shapes (timetables, traceback arrows, p(j) diagrams, trees), not embedded images, and an image-only scan misses them. Skip only near-duplicates and decoration (mascots, logos).
- A figure must match the text around it: same numbers, labels and instance. If the slide's figure uses a different example, change the text to match it or leave the figure out.
- **Draw any graph that is described as text.** Wherever notes or questions list edges ("A–B 4, B–C 2 …"), also show the graph with `GFIG` from `gfig.js` (`GFIG({e:'a-b:4 b>c', pos:{a:[0,0],b:[1,0],c:[1,1]}, cap:'…'})`). In questions, never highlight the answer in the drawing.
- Every figure has alt text and a caption that says what to notice, plus the source ("Lesson 2, slide 14").
- Figures sit on a white "plate" even in dark mode (slide art assumes a white background).
- Clicking a figure opens the lightbox: enlarged, 2× zoom toggle, previous/next across the figures in the current tab, Esc to close, arrow keys to move. Body scroll locks while open.
- Interactive diagrams (labs) are SVG drawn from theme tokens and redraw when the theme changes.
- SVG text colour: set it with `style="fill:…"` or a CSS class, never the `fill` attribute; the starter's `.chart text{fill:var(--muted)}` rule overrides attributes. Text on a filled node gets a colour that contrasts with *that node's* fill in both themes (light text on dark fills, dark on light). Give labels a halo (`stroke:var(--panel);stroke-width:5px;paint-order:stroke`) so they read over edges, and leave room at the edges of the viewBox so labels under the outer nodes are not clipped. Check every state of the lab (start, middle, finished) in both themes.

## Layout and interaction

- Works at phone width: 16px side gutters, no horizontal page scroll, grids collapse to one column (`minmax(0,1fr)` and `min-width:0` on grid children), tables and wide equations scroll inside their own wrapper.
- Safe areas: `viewport-fit=cover`, header sticks below `env(safe-area-inset-top)`, a fixed strip fills the inset.
- **Tab bar**: one row that scrolls horizontally; scrollbar hidden; edge fades and ‹ › arrow buttons appear only when there's more in that direction; mouse-wheel scrolls it sideways; drag-to-scroll with a mouse without triggering clicks; the active tab scrolls into view. Selected tab is obvious (filled pill or highlighter underline).
- Tab state: remembered in the URL hash (`#notes`) and in `sessionStorage` (per browser tab, so two open copies of the site stay on their own sections); progress (ticks, scores, answers) stays in `localStorage`.
- Each tab remembers its scroll position: on Ch 3 of Notes, go to Practice, come back to Notes, and you are on Ch 3 again. Survives reload. "Open" links and TOC links still jump to their target.
- Never make a container that holds running text (a question body, an explanation, a card face) `display:grid` or `flex` with the text as direct children: every `<sub>`, `<sup>` and `<b>` becomes its own row. Wrap the text in one element, or use block layout.
- Cross-links: any element with `data-go="tab"` switches tab; `data-note="section-id"` opens the notes at that section. Use them from the brief, plan and score screens.
- **Notes TOC**: sticky on wide screens, with its own scroll area (`max-height` + `overflow-y:auto`, `overscroll-behavior:contain`) so long TOCs don't run off-screen; group headers; scroll-spy highlights the section being read and keeps the active link scrolled into view inside the TOC; on narrow screens the TOC becomes static at the top. Clicking a TOC link scrolls with an offset that clears the sticky header (`scroll-margin-top`).
- Reveal patterns: `<details>` for check-yourself and answers. Never show the answer before the user commits. Timed mocks grade only on Submit, not per question.
- **Study plan drawer**: a "Plan" tab on the left edge opens the plan as a drawer from any tab, with the same checkboxes as the Study plan tab (ticks stay in sync) and progress. The starter has it.
- **Answer tracking**: every answer in a drill, quiz break or mock is logged per question. The Practice tab shows "Your results": accuracy, questions last answered wrong, **Drill my misses**, and **Copy summary** (plain text the user can paste into chat so the misses can be re-taught). The starter has it; give questions a stable `id` if their wording might change.
- **Print**: any tab meant for paper (cheat sheet, formula sheet) gets a `data-print` button. The starter opens a printable copy in a new window, because `window.print()` is often blocked inside the artifact frame; print CSS hides the header, buttons and drawer and forces light colours. Test that it actually opens.
- Quiz feedback: right answer green, chosen wrong answer red, others dimmed, explanation appears below, Next button. Keyboard: 1–4 or A–D to answer, Enter for next.
- Storage: wrap every `localStorage` call in try/catch, namespace keys with the course code (`cp312.tab`), and make the page work with storage unavailable.
- Dark mode: all colours from tokens; dark values under `@media (prefers-color-scheme: dark)` with `:root:not([data-theme="light"])`, and again under `:root[data-theme="dark"]`. `body` has an explicit background.
- Respect `prefers-reduced-motion`.
- Focus rings visible (`:focus-visible`), buttons are `<button>`, tabs use `role="tab"` + `aria-selected`.

## Pomodoro (when included)

Header pill shows mode and time remaining; panel with Focus / Short / Long modes, progress ring, Start/Pause, Reset, Skip, "working on" select listing the course's sections, today's tally per task, settings (lengths, chime, auto-start). Survives reload (stores end time, not a ticking counter). Tab title shows the time while running.

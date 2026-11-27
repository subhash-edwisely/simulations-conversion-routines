Every simulation on Edwisely Labs — the practice layer of ILI — is built from this system, whatever it simulates. A student who has used one simulation already knows how to use the next: only what happens on the stage changes. The look is Edwisely's colours and type on a calmer frame: soft neutral cards with rounded corners, purple and yellow as accents, and a near-black stage where the simulation happens. Labs is the one Edwisely product with rounded corners; everything else in the brand stays sharp.

## The one placement rule

**The left side is what the student does. The right side is what happens.** Controls, code and answer cards always sit in the left column; the stage and the teaching panels always sit in the right column. Nothing a student operates ever appears on the right except view tools on the stage (zoom, camera angle), which change only how they look, never the concept. Pick the layout for your simulation from the Layouts section; never invent a new arrangement.

**One control per job.** Each thing a student can change has exactly one control. Never repeat it as a stage tool, a second button or a menu item. When magnification or scale *is* the concept (an objective turret, a lens, a map scale), zoom belongs with those controls in the left column — never add separate Fit / 2× / 4× buttons on the stage as well. Stage view tools are only for looking that nothing in the left column already does (camera presets, fit to view).

## Anatomy, top to bottom

0. The **Learning index** drawer wraps every simulation page: open, collapsed to an icon rail, or hidden in full screen. Esc always brings it back. Four chapters — Introduction, Description, Instructions, Example — and an optional fifth, **Quiz**: 4–7 multiple-choice or multiple-select questions to check understanding after using the simulation (added when it helps, or whenever asked). The Quiz opens as a focused pop-up, one question at a time; after the last it gives a score, a few tips on what to revisit in the simulation, and a review with reasons — and can be retaken any number of times. See the LearningIndex component.
1. Breadcrumb: `← All simulations`, then the subject path as a `label` in `ink-2` with the topic in bold `purple`.
2. Header: title (`sim-title`), one-sentence sub-title (`body`), up to three readouts (`readout` numbers in `purple` over `label` text), the status pill, the light/dark toggle and the Tour button. Readouts are optional; never more than three.
3. Workspace: the left column (`rail-width`, or `code-width` for the Code layout) and the right column.
4. Right column, in order: the stage (its one-line explanation sits inside it, above the legend), then the teaching panel (trace table, log, tests or instruments).
5. **The page fits the window.** On desktop nothing scrolls as a whole: the controls column scrolls inside (action buttons pinned at its bottom), the stage fills the top of the right side and the results cards sit in a row below it, each scrolling inside. See Screen sizes.
6. Overlays: the primer before the first run (playback starts when it closes), the coach-mark tour, toasts. Nothing else floats.

## Content

- Voice: a calm lab instructor. Present tense. Second person to instruct ("Press Play"), third person to narrate ("LRU evicts page 2 — it was used longest ago").
- The explanation line inside the stage says one short sentence (about 12 words), cause then effect, and names the rule being applied. It is always shown — there is no narrator card and no Explain toggle; remove it only when asked, for that simulation. Good: "Page 0 is back. LRU kept it, so it hits." Bad: "Something interesting happened!"
- Emphasis follows the Edwisely rule exactly: bold `purple` text on a `yellow` highlight, using `<mark>`. One per explanation line, for the named rule ("Belady's anomaly", "leaf split").
- Sentence case for titles, buttons, options and answers. Uppercase only for `label` text.
- A hint under a control says what the current choice does, not what the control is: "Forwarding sends the result straight to the next instruction."
- An action keeps its name through the flow: Play ↔ Pause, Step, Reset, Run, Lock in answer. The toast after a reset says "reset".
- British/Indian spelling (memorise, colour). Numbers use tabular figures. No emoji anywhere in the interface.

## Instrument simulations

When the simulation is a real instrument the student operates — a microscope, telescope, oscilloscope, burette, balance, signal generator — and the result shows *live* as they turn the controls:

- **Controls look like the instrument's own.** Use rotary knobs where the real thing has knobs (see ControlInputs): a concentric coarse + fine knob for focus, a notched turret for lenses or ranges. They sit in the left column like any other control and count toward the six-input limit (a coarse + fine pair counts as one).
- **No Play button.** The result follows the controls, so there is nothing to start; the dock keeps only actions such as a safe reset (Lower stage) and Reset.
- **One main view, one inset.** The view the student watches while turning (the eyepiece, the screen) fills the stage; a second view that explains it (a side view of lens and slide) is a small inset in the stage's bottom-left corner — about a third of the stage width at most and half its height — never an equal split. The main view is placed beside the inset on wide stages and above it on narrow ones so they never overlap. The inset shows only what matters while operating (gaps, distances, in focus / out of focus) in large tags, without small part labels.
- **A turret shows what it won't allow.** A position that isn't available yet is drawn locked on the dial and on its label, with the reason on hover, so a refused turn never looks like a broken knob. The dial's pointer always starts on the selected position.
- **The inset keeps its shape.** A fixed 4:3 landscape box at a fixed size per screen size; whether it sits beside or under the main view is decided only by the stage's size (screen and window changes), never by content such as the explanation line, so turning a knob can't flip or stretch it.
- **Zoom stays with the controls.** The instrument's own magnification control is the zoom (One control per job); no extra zoom on the stage.
- **Phones:** the knobs sit in the bottom sheet's visible strip (not a button), so students turn them while watching the main view; the main view comes first on the stage, with the inset under it. Other controls and actions stay inside the sheet.
- **Safety and technique are part of the lesson.** Model what goes wrong with bad technique (a lens touching the slide, too little light at high power) on the stage, and track good technique in a results card with ✓ / × and a word.

References: Using a Light Microscope (`light-microscope.html`) — focus knob, objective turret, light knob, eyepiece with a side-view inset, and a Technique card; Observing with a Telescope (`telescope.html`) — eyepiece turret, dual-speed focuser, tracking switch, a sky-map inset and real drift. Copy its knobs and page shell. Every control is also drawn in `labs-controls.pdf` (light and dark pages).

## Playback

- **Already playing when the page opens.** A simulation with a transport — Step-through, Compare, Scrub, and Explorer simulations whose main action plays something (Pump, Unfold) — starts playing as soon as the page loads, on every visit and every refresh. Students see the idea moving before they touch anything.
- **The primer comes first.** If the primer shows on a first visit, playback starts the moment it closes (Skip to the lab, Esc, or its last step).
- **Only the student stops it.** Playback pauses when the student presses Pause or Space, and while the tour runs. The paused state is never remembered: the next visit or refresh plays again.
- **Play and Pause are one button** — the primary button in the dock. While playing it shows the pause icon and reads Pause; while paused it shows the play icon and reads Play — or the action's own name, such as Pump or Unfold. When a run has ended it reads Replay (or the reverse action, such as Fold) and starts again. Never show Play and Pause as two buttons.
- **No autoplay where it would answer the question or skip the student's turn:** Predict (nothing runs before Lock in answer), Drag & place (the run-through unlocks after everything is placed correctly), Code (runs after Run) and Build (runs after Check) open still. An Explorer whose result simply follows the controls has nothing to play.
- With reduced motion it still plays, stepping instead of tweening.
- Moving content must always be pausable: the Pause button stays visible in the dock (on phones, in the bottom sheet's visible strip) and Space toggles it.

## Colour

- The page is `canvas`. Everything a student reads or touches sits on white `surface` cards with `shadow-card` — no outlined boxes. Recessed areas inside cards (segmented tracks, unselected options, table cells) are `well`.
- Text is `ink`; secondary text and small labels are `ink-2`. Never set body text in purple.
- `purple` is an accent, not a background. Use it for the one primary action per area, selected states, readout numbers, links, the focus ring and emphasised text. If more than a handful of purple things are visible at once, something is wrong.
- The stage is the light lilac stage (see Page theme, light stage). Purple and yellow are the only saturated colours that carry signal on it, so they always mean something.
- `yellow` means "this, right now" on the stage, every time. On light surfaces it appears only behind text: the brand highlight (bold `purple` on `yellow`), the current table column, the current log row (`yellow-200`). The tour spotlight ring is yellow too. Never yellow text on white.
- Yellow buttons (`lab-btn--yellow`) appear only on dark surfaces: the stage's empty state and the tour card.
- `good` / `bad` (`sig-good` / `sig-bad` on the stage) are for right and wrong only — never for branding or categories. Every use carries ✓ or × and a word.
- Stage data: `sig-focus` (now, yellow), `sig-change` (just changed, lilac), `sig-good`, `sig-bad`, `sig-idle` (dashed, not yet). Categories use `cat-1` to `cat-3`; past three, label things directly.
- Physical fields on the stage (stress, temperature, charge) use the diverging pair `field-compress` (blue) and `field-tension` (orange), with `compress-ink`/`tension-ink` on light washes in tables. They are never right/wrong and always carry a word (COMP, TENS).
- Overlays dim the page with black, never purple: the primer scrim and the tour spotlight are `rgba(0,0,0,0.6)`, so the one highlighted thing is the brightest thing on screen.

## Type

- Google Sans for everything (`sans`), falling back to Aptos. Set the title in `sim-title`, the explanation line at legend size (12px), panel names in `panel-title`, controls in `ui`, hints in `hint`, small headings in `label`.
- Google Sans Code (`code`) is the single exception, only for the code editor, console, trace-table cells and values that must line up (`code`, `data`).

## Group colours

Eight reusable colours for categories and groups — violet, teal, rose, indigo, ochre, sky, olive, slate (`group-1` … `group-8`, each with `-soft` and `-ink`). Add `lab-group-N` to a bin, chip, slot, tag, table row or legend key. Use them **individually** (one per bin, Big-O Sort) or **grouped** (items sharing a group's colour, Inside a Computer). Use them in order, keep each colour's meaning fixed within a simulation, always show the group's name too, and never use them for right/wrong, "now" or physical fields. If a colour would give away an answer, reveal it only once the piece is placed correctly. See GroupColours.

## Illustrated scenes

When the stage draws real things — vehicles, machines, buildings, apparatus, people, animals — colour them; don't leave them grey. A picture-heavy scene that stays monochrome reads as a wireframe, and students recognise coloured objects faster.

- Colour objects from the group colours: `var(--group-N)` for the body, `-soft` for highlights, glass and panels, `-ink` for outlines. Put the object inside a `lab-group-N` group so its colours follow the stage theme. One main colour per object, a second for a distinct part (a truck's cab and cargo box).
- Materials have fixed choices: steel and machine parts → group 8 (slate) with a soft highlight; liquids → `--liquid` (see below); warning surfaces → group 5 (ochre) with dark stripes; glass → `stage-raised` at low opacity; tyres and seats → near-black #23212b.
- **Liquids must read without colour.** Fill with `--liquid` (at least 3:1 against every stage background, on both stages), add a ripple texture in `--liquid-line` and a bright surface line, and draw anything on top of the liquid in `--on-liquid` (white on the dark stage, near-black on the light one). A soft tint alone is not enough — it measured 1.13:1 and disappears for colour-blind students.
- **Arrows and marks that cross a coloured area** get a dark outline (a wider stroke underneath) so they stay visible in greyscale.
- Check illustrated scenes in greyscale as well as both stages: every object and every meaningful mark must still be distinguishable.
- Never decorate with the colours that carry meaning: yellow (now / your input), lilac (just changed / output), green and red (right / wrong), blue and orange (stress fields). Keep force arrows, data and highlights in those colours so they still stand out against the coloured scene.
- Data diagrams — trees, tables, frames, graphs, schematics — stay neutral and use colour only for meaning. Colour is for illustrations.
- Check the scene on the light stage, in greyscale, and on a projector if you can.

Reference: Hydraulic Lift (rose car, ochre-and-teal mini-truck, indigo motorbike, striped ochre platform, slate pistons, sky oil).

## Page theme, light stage

- **Light page by default, dark page on a toggle, light stage always.** A moon/sun button in the header switches the page — cards, text, controls, the Learning index — between light and dark (`data-theme` on `<html>`). A first visit follows the device setting; after that the student's choice is remembered (`labs-theme`). The stage is always the light stage (`data-stage="light"` on `.lab-stage`), on either page: there is no stage setting and no Display menu — a light stage stays readable on a classroom projector, where a dark stage washes out to grey.
- **The stage stands apart from the cards** with a faint lilac fill (`--stage: #f9f7fe`), a 1.5px lilac edge (`#d5caec`) and a lifted lilac shadow — all in `labs-kit.css`. Chips and raised items on the stage use `--stage-raised` (`#efeaf9`).
- **On the light stage** "now" is a yellow fill with a purple outline (yellow lines vanish on white), "just changed" is purple, and text on yellow or green fills stays dark. A yellow legend key gets the same purple outline (`lab-chip__key--focus`). 3D scenes use soft shadows on a pale floor, gentler studio lighting, a mid-grey object and deeper blue/orange (see Bending Stress).
- **Colours on the stage reach 3:1.** Every legend key, line and category colour that carries meaning must reach at least 3:1 against the stage and against its chip (WCAG 1.4.11). On the light stage `--cat-1` is deep amber (`#a16207`, not yellow) and `--cat-3` is `purple-400` (`#7e51cd`, not pale lilac); the scene and its legend use the same variables, so they always match.
- **Dark page: soft, never faint.** The dark page keeps surfaces close together, but every text tier passes 4.5:1 on cards (ink 16:1, ink-2 10.8:1, ink-3 6.6:1, accent 8.6:1), and every card, button, option, tab and slider bar has a faint 1px edge (`--card-edge` #403b4f, about 1.6:1, through `--shadow-card`) so shapes read without shadows. Dividers inside cards are a step softer (`--hairline` #353142). A selected option gets its purple tint plus a 1.5px `#9d7fe0` ring. Never add a dark-page grey below the ink-3 tier, never remove card edges on dark, and never design a dark stage.
- Test both pages: on the dark page no text outside the stage falls below 4.5:1, every card shows its edge, and the stage looks exactly as it does on the light page.

## Live results panel

Numbers and states that describe what's happening on the stage — readouts (pressure, faults, faces), the status pill (Running, Flat, Can lift) and an optional caption — live **inside the stage**, in the live results panel (`lab-hud`), never in the page header. The header keeps only the title and buttons.

- **Top-right of the stage, without a box.** The status pill comes first, then each value on its own chip (`--stage-raised`, the same as the legend chips), aligned to the right edge; numbers are moderate (16px), so the scene leads and the values support it. A caption, when it adds something the chips don't (lift height, settings), sits under them, right-aligned. Write units in the caption as they are (µm, not uppercased).
- View tools move to the **top-left**, opposite the panel; the legend stays at the bottom.
- When a value changes, its chip flashes a short yellow underline (yellow = "this just happened"); reduced motion turns this off.
- **Steady breathing room.** Stage content starts below the panel and ends above the legend, with about 24–28px between them on every screen; the panel and legend heights are measured live (`--hud-h`, `--legend-h`), so nothing is ever covered, even when the values wrap onto two lines. Never fix the panel height or remove the measuring script — that is what collapsed the gap in static frames.
- **Phones:** the panel sits in normal flow at the top of the stage, full width and right-aligned; every readout is shown. The drawing keeps its own height under it (the stage has a minimum height there), so it can never shrink to nothing.
- Markup: `<div class="lab-hud" role="group" aria-label="Live results">` + the status pill + `<div class="lab-readouts">` + the optional caption, as the first child of `.lab-stage`. Copy the small script (measures `--hud-h` / `--legend-h`, flashes changed values) from any reference simulation.

## Results

- Results (logs, tables, rules, answers) live in `<aside class="lab-results">` next to the stage, in a `lab-workspace--results` workspace.
- **Placement: below the stage by default.** Results cards sit under the stage (`data-results="below"` on `.lab-page`), side by side when there are two areas (pinned card and tabs). Put them on the right only when the person asks (`data-results="right"`), or use `"auto"` for right-when-there's-room.
- **Don't repeat the stage.** A results card must add something the stage and its live results panel don't already show — working and formulas, history, logs, comparisons, records, sheet sizes. A card that only restates live values or the labels on the stage is left out, unless the simulation really needs it or the person asks for it. (Bending Stress dropped its "Stress at each point" table for this reason: the beam already labels each point COMP or TENS.)
- **1–2 cards:** all visible (stacked on the right, side by side below).
- **3 or more cards:** one pinned card that's always visible (the most-used one) plus tabs for the rest (`lab-results--pinned`, `lab-results__pin`, `lab-results__tabset`). A tab whose content changes while hidden gets an update dot. Reference: Bending Stress (pinned Load map, tabs Rule · Answers).

## Screen sizes

Built into the kit — every simulation gets it.

| Width | Layout |
|---|---|
| 1500px and up | Compact header fixed on top · Learning index open · controls column beside the stage · stage on top, results cards in a row below · nothing scrolls except inside |
| 860–1499px | Same; the Learning index is a 76px icon rail that opens over the page |
| Under 860px | The page scrolls · results cards below the stage; a card past about 5 entries scrolls inside its content · compact header on top · stage, then cards · controls in a bottom sheet whose collapsed bar is never more than 25% of the screen and always shows the action buttons and up to three main controls |

- **Desktop never scrolls as a whole.** The controls column scrolls inside with its action buttons pinned at the bottom; each results card scrolls inside — one scroll per card, never a scroll inside a scroll.
- **Newest first.** Every log, history or list of runs adds its newest entry at the top.
- **Results on the right only when asked** (`data-results="right"`): stage left, cards stacked right.
- **The results cards are always visible** under the stage (about 38% of the height, 210–380px).
- **Stage zones:** top (tools, status, live values) · drawing · bottom (explanation, legend). Nothing floats over the drawing.
- **The main element comes first.** Helpers give way: insets shrink, the legend stays on one row and scrolls sideways, long live-value labels wrap inside their chip.
- **Long tab names** fit, then shrink together (never below 11.5px), then only the longest glide — right to left, pause, back, pause. With reduced motion they end in "…".
- **Nothing is hidden or cut off** — it wraps, moves, glides or scrolls. A header title or subtitle that does not fit glides, like long tab names.
- **Phones and small tablets (under 860px):** the cards sit below the stage in the page's scroll. Any card whose content runs past about 5 entries (log rows, table rows, list items, or very long text) scrolls inside that content, capped at the 5th entry with a fade at the bottom; its title and switches stay put. Short cards show in full. A swipe that reaches the top or bottom of a capped list carries on to the page — it is never trapped. Wide tables wrap. `labs-cards.js` does this; desktop is unchanged. one-finger swipes always scroll the page, even over a 3D stage. No forced rotation.
- **Few words by default:** title ≤ 5 words, subtitle ≤ 12, explanation ≤ ~12, card descriptions ≤ 8. Longer text when needed or asked — wrapped or gliding, never spilling out.
- **Test widths:** 1920, 1600, 1440, 1366, 1280, 1180, 1024, 900, 860, 859, 759, 600, 390, 360.

## Shape, depth and motion

- Corners are rounded and nest by size: `radius-sm` inside controls, `radius-md` for controls, `radius-lg` for cards, `radius-xl` for the stage and primer, `radius-pill` for pills and chips. Shapes drawn on the stage get 6px corners.
- Depth comes from fills and shadows, not outlines: `shadow-card` on white cards, `shadow-raised` on a selected segment, `shadow-stage` under the stage, `shadow-float` on the primer, tour card and toasts. Hairlines (`hairline`) only separate rail sections and the header.
- No decorative gradients. The only gradient in the kit is the slider's filled track, which draws a hard edge.
- **Sliders are fill bars by default:** the name above, the value inside the bar, the end labels below; the filled part `purple-400` with a slim `purple` handle. Specialised sliders (ticked, nudge ends, block meter, two handles, log scale, typed value, reference band) are chosen by context — see ControlInputs.
- Motion lives on the stage; it is the content. Chrome changes state in 160ms at most. With reduced motion, animate by stepping, not tweening, and never auto-rotate a 3D camera.

## Choosing 2D or 3D

Decide per simulation by what helps a student understand. Use 3D only when depth carries meaning (a surface whose height is confidence, physical space, rotation itself). Use 2D when students must read structure exactly (trees, tables, frames, graphs, timelines, circuits). Both use the same stage, colours and overlay zones. A 3D view always offers Top / Angled / Side presets in its view tools, and Top must read like the 2D version. Label 3D scenes with flat text that faces the screen. One simulation may mix both — one view each, as in the Explorer layout.

## Accessibility and keyboard

- Focus is a 2px `purple` outline with a 2px gap; on dark surfaces it is `yellow`.
- Nothing is told apart by colour alone: legend chips pair a colour with a shape (dot, square, ring, dash), right and wrong always carry ✓ / ×.
- Keys: Esc also closes the phone sheet first. Space play/pause (the simulation starts playing, so Space usually pauses first), → step, R reset, Ctrl+Enter run code, 1–4 pick an answer, Enter lock in (or pick up a piece), 1–n place a held piece, Ctrl+Z undo, F full screen, Esc learning index, ? tour.
- The explanation line (`lab-explain`) is an `aria-live="polite"` region. There is no Explain toggle.
- **Pills vs diagram labels.** Pills are only for what sits on top of the stage: live values, the legend, stage tools and the explanation tag. Labels that belong to the drawing — forces, pressures, dimensions, part names — are plain text next to what they name, with a halo in the stage colour (`lab-dlabel`), so they never look like live values.
- Stage zoom is + and − in the stage tools, plus scroll over the stage and the + / − keys (keypad too) when the stage has focus (`tabindex="0"`, purple focus ring). No Fit or preset zoom buttons. The zoom pill (and any camera-view pill) is the same height as the live-value and legend chips — 28px, 24px in compact sizing — so every pill on the stage lines up.

## Iconography

Use Edwisely's own solid icon set where an icon exists. The previews here use thin Lucide line icons at 16px as stand-ins: play, pause, step, reset, zoom, fit, help, check, pin, trash. Icons are `ink` on light surfaces (`purple` when selected) and `stage-ink` on the stage. The Ed logo is not part of this system; the site header carries it.

## Rebuilding an existing simulation

When someone attaches an existing HTML simulation and asks for it on this system, use the file only as a reference for **what** it teaches and does — concept, controls, values, formulas, states, wording, data. Never carry over **how** it looks: no CSS, colours, fonts, spacing, layout, class names or markup structure from it. Rebuild from the tokens, the kit and the closest reference simulation, and say in one line what changed.

## Building a simulation

Load `tokens.css`, then `components/bundle.css`, and build with the `lab-` classes the components show. Draw stage scenes as SVG with the `lab-scene` classes (`node`, `is-focus`, `is-change`, `is-idle`, `fill-good`, `fill-bad`, `edge`, `t-dim`, `t-dark`) so every simulation shares one visual vocabulary. Keep the stage's top 60px and bottom 48px clear of scene content — the legend, view tools, caption and status live there.

## AnswerCards

Answer cards for the Predict layout, in every state: idle, chosen, wrong and correct.

The consumer provides the key (A–D) and the answer text. Set `aria-pressed` when chosen and add `is-wrong` / `is-correct` with a `lab-answer__tag` after the run.

- Do always pair the colour with ✓ / × and a word.

## BuildLayout

Build layout: parts and the selected item's properties in a tabbed left column, the board on the stage, results below.

The consumer provides the parts, the board and the check. Use `lab-tabs`, `lab-parts`, and a dock whose primary button is Check.

- Do keep properties of the selection in the left column's Selected tab.
- Don't open an inspector on the right.

## Buttons

Buttons: primary (purple), secondary, quiet, disabled, icon, the light/dark toggle, and the docks that pin them to the left column.

One primary per area. `lab-btn--yellow` only on dark surfaces. The dock (`lab-rail__dock`) always ends the left column and lists its keys in `lab-keys`.

- Do make Play and Pause one primary button that swaps icon and label: Pause (pause icon) while playing, Play (play icon) while paused — or the action's own name, such as Pump — and Replay after the run ends.
- Do start a simulation with a transport already playing on every page load; it pauses only when the student presses Pause or Space.

## CodeLayout

Code layout: task, editor and Run on a wider left column; the stage replays what the student's code did.

The consumer provides the task, starter code, the replay trace and tests. Use `lab-workspace--code`, `lab-editor` (`is-run` marks the replaying line, `is-error` plus `lab-editor__msg` marks a problem), `lab-tests` and `lab-console`.

- Do explain the first failing test in the explanation line, in plain words.
- Don't show the correct code.

## CompareLayout

Compare layout: two or three strategies run as lanes on the same input, driven by one transport.

The consumer provides each lane's state and score. Use `lab-lanes` and `lab-lane` inside the stage; the first lane is the input.

- Do start the transport playing when the page opens.
- Do keep every lane at the same scale and order.
- Do show one lane's trace at a time below, chosen with a segmented control.
- Don't mark a winner with colour alone.

## ControlInputs

The three inputs a left column uses: segmented controls, option cards and sliders.

Use `lab-seg` for 2–4 short choices, `lab-option` (or `lab-option--check` for multi-select) for presets that need a line of description, and `lab-range` for one continuous variable (set `--p` to the filled percentage). Follow each with a `lab-hint`.

**Slider — the default is a fill bar.** Every continuous value uses `lab-slider` + `lab-range`: the name above, the value inside the bar at its right end, the two end labels (`lab-slider__scale`, e.g. Closed / Open, 0.5 kN / 5 kN) below at the extremes. The filled part is `purple-400`, the handle a slim `purple` bar at the edge of the fill; the bar is 44px tall (38px in compact sizing). Set `--p` to the filled percentage and include the small slider script from any reference simulation, which moves the value to the filled left end, in white, once the fill reaches it. Keep the markup: `<div class="lab-slider"><div class="lab-slider__row"><label class="lab-slider__name">…</label><span class="lab-slider__value">…</span></div><input class="lab-range" type="range" …><div class="lab-slider__scale"><span>min</span><span>max</span></div></div>`.

**Variants by context** — pick one when the default doesn't fit, or combine them when nothing does (see `slider-styles.html`, with `slider-styles-light-fill.html` as the lighter alternative):

- **Slim** (`lab-slider--slim`, 28px) — several sliders in a tight column.
- **Ticked stops** — a few meaningful values (0.001 … 1); snaps, value in a bubble above the handle.
- **Nudge ends** — − / + buttons at the ends for exact single steps (hold to repeat).
- **Block meter** — ten blocks for levels read at a glance (signal, brightness).
- **Two handles** — a low–high range in one control; handles can't cross.
- **Log scale** — values across powers of ten; one decade per equal step, labelled 10 · 100 · 1k.
- **Typed value** — a box beside the bar when exact numbers matter.
- **Reference band** — a grey hatched usual range on the track; never when that range is the answer.

Mixing example: a log-scale slider with nudge ends for resistance; a ticked slider with a typed value for learning rate.

- Don't use more than six inputs in Scenario and Model together; split the simulation instead.

**Instrument knobs** (for instrument simulations; drawn as SVG in the left column, `--purple` only for the pointer and active outline, `well` face, `shadow-raised` body):

- **Rotary knob** — angles, phases, settings on a scale. The pointer aims at the finger: pressing or dragging anywhere turns it to point there (dragging never runs backwards), the scale gap at the bottom holds the nearest end, and tapping a scale label jumps to it.
- **Coarse + fine knob** — one concentric control in two tones: the outer ring (coarse) a soft slate (`#dfe3ea` fill, `#8a93a0` edge, darker `#5b6573` grip ridges), the centre (fine) white with light ridges; the legend under it uses the same two swatches with the words (Ring coarse · Centre fine). The outer ring moves in big steps, the centre in small ones, both turning with the finger for unlimited turns. Each part is its own Tab stop and slider for screen readers; the part being held or focused gets a purple outline, and a small legend under it (Ring coarse · Centre fine) highlights too.
- **Notched turret / dial** — 3–5 ordered positions (objective lenses, ranges). Tap a position or turn and let go; it clicks to the nearest one in 160ms. Refuse a position that isn't safe yet, and say why in a toast and the explanation line.
- Turn with the arrow keys: Right / Up = clockwise, Left / Down = anticlockwise.
- Redraw the knob on every pointer move; redraw the stage at most once per frame so turning stays smooth.
- Show the focus ring only for keyboard use, never after a mouse or touch press.
- Keep ridges and ticks few (about 12–15 grip ridges, ticks every 15°) so the knob reads clearly on a projector.
- Show the value the knob sets (stage height, lens and NA) above it, never the result it produces — results belong on the stage.

## DragPlace

Drag-and-place pieces and targets: a tray of `lab-piece` cards in the left column, `lab-bin` (many pieces) or `lab-slot` (one piece, placed over a `lab-diagram`) targets on the stage, placed pieces as `lab-placed` chips, and a `lab-ghost` that follows the pointer while dragging.

The consumer provides the pieces (text, correct target, a one-sentence reason) and the targets (name, short description, number key). See the Drag & place section of Layouts for the full rules.

- Do support drag, tap-then-tap and keyboard (Enter to pick up, 1–n to place, Esc to put down) on every simulation.
- Do keep right/wrong hidden until Check, and leave wrong pieces movable.
- Do move the tray into the dock on phones.
- Don't let a piece be dropped on the right-hand column outside the stage; the tray is the only place to return it.
- Do colour bins (or correctly placed pieces) with group colours — `lab-group-1` … `lab-group-8` — and keep right/wrong as ✓ / ×.

## ExplorerLayout

Explorer layout: live parameters on the left, a stage that may split into two linked views, and two instrument panels below.

The consumer provides the views (one may be 3D), a chart and an inspector. Use `lab-stage--split` with a `lab-stage__view` per view and `lab-instruments` for the panels.

- Do apply slider changes live; never reset.
- Do offer Pin this run so students can compare two settings.
- Don't split into more than two views.
- Do use the instrument variant when the student operates an instrument and watches one view: that view fills the stage and the other is a small bottom-left inset (`lab-stage__view` positioned in the corner), not an equal split.

## GroupColours

Eight reusable category colours — violet, teal, rose, indigo, ochre, sky, olive, slate — for anything that belongs to a group: drag-and-drop bins, labelled parts, categories in a table, series in a chart.

Add `lab-group-1` … `lab-group-8` to an element; it sets `--grp`, `--grp-soft` and `--grp-ink`, and the kit colours `lab-bin`, `lab-placed`, `lab-slot`, `lab-gdot` (dot), `lab-gname` (coloured name) and `lab-gtag` (tinted tag) from them. Values switch with the page theme on page surfaces and with the stage theme inside the stage.

- **Individual:** one colour per bin or category, in order (Big-O Sort: six bins, groups 1–6).
- **Grouped:** several items share their group's colour (Inside a Computer: Processor, Memory, Storage, Connections).
- Use them in order from 1, and keep a colour's meaning fixed within a simulation. Six or fewer is best; never more than eight.
- Always show the group's name too (legend, tag or label) — colour is never the only cue.
- Group colours mark belonging only. Right/wrong stays green ✓ / red ×, "now" stays yellow, stress stays blue/orange. Don't use group colours where field colours appear.
- If the colour would give away an answer (labelling the parts of a diagram), show it only after the piece is placed correctly.
- **Illustrated scenes:** colour physical objects (vehicles, machines, apparatus) with group colours — body `--group-N`, highlights `-soft`, outlines `-ink`; steel = group 8, liquids = `--liquid` with ripples (readable without colour), warning surfaces = group 5. See Illustrated scenes in the guide.

## Guidance

The explanation line, the coach-mark tour and toasts.

The explanation line (`lab-explain`) sits inside the stage just above the legend, at legend size, and uses `<mark>` for the named rule; it is always shown. The tour rings its target with `lab-coach-ring` and explains in a near-black `lab-coach` card, with the rest of the page dimmed in black. Toasts (`lab-toast`) confirm a change and may offer one action such as Undo.

## LearningIndex

The Learning index is the drawer every simulation sits in: four chapters (Introduction, Description, Instructions, Example) that explain the idea behind the simulation, and an optional fifth, Quiz.

Wrap the page in `li-shell` with an `li-drawer` and an `li-main`. The consumer provides the four chapters' text. The drawer has three states, set on `li-shell`:

- `data-drawer="open"` — 312px drawer, one chapter expanded at a time (`aria-expanded` on `li-item`, `hidden` on its `li-body`).
- `data-drawer="collapsed"` — a 76px rail of chapter icons; clicking an icon opens the drawer at that chapter. The edge tab (`li-handle`) toggles open and collapsed. Remember the student's choice.
- `data-full="true"` — full screen: the drawer, breadcrumb and sub-title hide and the stage grows. Use the browser's full-screen mode where allowed. The header's full-screen button (`li-full-btn`) and the F key toggle it.

Esc always brings the index back: it leaves full screen and opens the drawer. When leaving full screen, show a toast saying so ("Press Esc to see the learning index").

On phones the drawer is a sheet over the page with a dark scrim, opened from a book icon in the header (`li-index-btn`) and closed with `li-close`.

- Do keep chapter text short: two or three short paragraphs each, with the formula in Example.
- Don't put controls in the drawer; it is reading, not doing.
- Do add a Quiz chapter when it helps students check their understanding, or whenever asked: clicking it opens a focused pop-up (`lab-quiz`) with 4–7 questions, one at a time, each strictly multiple choice (one answer) or multiple select (all that apply). Score only after the last question, with a short message, up to three improvement tips (`data-tip`) and a review with reasons (`data-why`); Try again as often as wanted; the chapter shows best score and tries. See `telescope.html`.
- Don't use typed answers, true/false toggles, matching or ordering in the Quiz.
- Don't give the Quiz item a dropdown arrow (`li-item__chev`): it opens a pop-up, not an accordion. Only chapters that expand in place show the arrow.

## PredictLayout

Predict layout: the student locks in a multiple-choice answer, then the stage plays it out and explains.

The consumer provides the question, three or four answers, the run for each answer and the explanation. Use `lab-answers` with `lab-answer` cards.

- Do keep the stage empty until an answer is locked in.
- Do reveal the correct answer only after the run finishes.
- Do allow Replay with another answer afterwards.

## Primer

The primer: a three-or-four-step introduction shown before the first run.

The consumer provides a title, two sentences and a small stage figure per step. Always offer Skip to the lab.

- Don't teach the whole lesson here; set up the question the simulation answers.
- Do start playback the moment the primer closes (Skip, Esc or the last step).

## ScrubLayout

Scrub layout: a full-width stage with a timeline scrubber, for fixed sequences with nothing to set.

The consumer provides the named steps and one explanation line per step. Use `lab-workspace--norail` and `lab-scrub`.

- Do play through the steps as soon as the page opens.
- Don't use this layout once the simulation has a single variable; switch to Step-through.

## SimHeader

The simulation header: breadcrumb, title, one-line sub-title, up to three readouts, status, the light/dark toggle and Tour.

The consumer provides the subject path, title, sub-title and readouts. Status states: `ready`, `running`, `paused`, `done` via `data-state` on `lab-status`.

- Don't add a brand mark or emoji; the site header carries the logo.
- Don't add a Display menu or a stage setting — the stage is always light. Header buttons are the light/dark toggle, the tour and full screen; there is no Explain toggle.

## Stage

The stage: the light lilac viewport every simulation renders into, with its overlay zones and six signal states.

Live values top-right (`lab-hud`: status pill, then each value on a chip), view tools top-left (`lab-stage__tools`), legend at the bottom (`lab-stage__legend`); `lab-stage__empty` before the first run. Keep 24–28px between the values, the drawing and the legend; on phones the values sit full width at the top and the drawing keeps its own height.

- Do keep yellow for 'now' only.
- Don't put scene content in the top 60px or bottom 48px.
- Don't add a stage view tool that repeats a left-column control (for example + / − zoom when an objective turret already sets magnification) — one control per job.
- Do label the drawing with plain haloed text (`lab-dlabel`), not pills — pills are for live values, the legend, tools and the explanation tag.
- Do keep every stage pill one height: the zoom pill and camera-view pill match the live-value and legend chips (28px; 24px compact).

## StepThroughLayout

Step-through layout: controls on the left, stage and trace on the right, for anything that advances in discrete steps.

The consumer provides the scene SVG, one explanation line and one log or table entry per step, and up to three readouts. Use `lab-workspace`, `lab-rail` (Scenario → Model → Run, transport in `lab-rail__dock`), `lab-column`, `lab-explain`, `lab-stage`, `lab-panel`.

- Do start playing as soon as the page opens; pause only when the student asks.
- Do reset the run when Scenario or Model changes, and say so in a toast.
- Don't put zoom or camera controls in the rail; they go in `lab-stage__tools`.

## TracePanel

Teaching panels: the textbook view of what the stage just did, as a table or a log.

On phones and small tablets (under 860px), `labs-cards.js` caps any results card whose content runs past about 5 entries and lets that content scroll inside (newest entries stay on top); keep each list or table as its own child of the `lab-panel`, after the head and any switch, so the script can find and measure it.

Use `lab-trace` with `is-now` on the current column, `is-hit` / `is-fault` for results, `is-change` for newly placed values and `is-future` for what hasn't happened; or `lab-log` with `is-now` on the current entry.


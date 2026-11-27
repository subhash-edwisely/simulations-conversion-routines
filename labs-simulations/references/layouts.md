# Layouts by simulation type

Find the first question that fits; that is the layout. A simulation that combines two (predict first, then explore) runs them as phases in the same left column, one at a time.

| Question | Layout |
| --- | --- |
| Does the student write code? | Code |
| Does the student pick an answer before anything runs? | Predict |
| Does the student drag, sort or label pieces into fixed spots? | Drag & place |
| Does the student build something and test it? | Build |
| Do two or three strategies run on the same input? | Compare |
| Does it advance in discrete steps with cause and effect? | Step-through |
| Do continuous variables change a live system? | Explorer |
| Is there nothing to set — only a sequence to follow? | Scrub |

## Step-through

For algorithms and processes that move in steps: B+ tree inserts, CPU pipelines, sorting, scheduling, graph search. Left column: Scenario, Model, Run, with Pause/Step/Reset pinned at the bottom. It is already playing when the page opens; Play and Pause are one button. Right column: the stage (its one-line explanation inside, above the legend), then the trace (a table or a log) at full width. Every step updates the explanation line and adds one trace entry. Changing Scenario or Model resets the run with a toast. Reference: B+ Tree Index Lab, Pipeline Lab.

## Explorer

For continuous systems where the lesson is "what happens if I change this": training a network, projectile motion, RC circuits, sampling. Left column as Step-through, mostly sliders. Changes apply live and never reset. The stage may split into two linked views (each with its own name and view tools; the legend moves to the stage's bottom edge). Below the stage, two instrument panels side by side — a chart and an inspector. Offer "Pin this run" so students compare then against now. If the main action plays something (Pump, Unfold), it is already running when the page opens. Results can be live calculations — the working written out with the current numbers — pinned, with tabs for the rest. If the scene is wider than it is tall, redraw it for tall stages rather than letting it shrink. Reference: Hydraulic Lift (Pascal's law).

**Instrument variant.** When the student operates a real instrument and watches one view while turning its controls (looking down a microscope, reading an oscilloscope), don't split the stage evenly: the watched view fills the stage and the explaining view is a small inset in the bottom-left corner. Controls are the instrument's own knobs in the left column; there is no Play button because the result is live; on phones the knobs sit in the bottom sheet's visible strip; magnification stays with the instrument's control, never repeated as stage zoom. See Instrument simulations in the guide.

When a concept has two linked representations — a 3D object and its 2D drawing, a circuit and its graph — use a split stage: one view each, side by side on wide screens and stacked on narrow ones, with matching colours and labels in both, and results below so each view keeps its width (`data-results="below"`). Reference: Surface Unfolding (3D solid unfolding next to its true-size development).

## Compare

For two or three strategies on the same input: FIFO vs LRU vs Optimal, stall vs forward, BFS vs DFS. Left column adds Strategies (check-box option cards) between Scenario and Model. The stage stacks lanes at one shared scale, with the input as the first lane and each lane's score on the right. One transport drives every lane, already playing when the page opens. The trace below shows one lane at a time, chosen with a segmented control. Never declare a winner by colour alone. Reference: Page Replacement Lab.

## Drag & place

For sorting, matching and labelling. Two kinds of target:

- **Bins** (`lab-bins` of `lab-bin`) hold many pieces each — sorting into categories (Big-O classes, rock types, protocol layers). Reference: Big-O Sort.
- **Slots** (`lab-slot` over a `lab-diagram`) hold one piece each — labelling a diagram or filling a structure. Dropping on a filled slot sends its piece back to the tray. Position slots in % of the diagram so they scale; on phones the diagram keeps a 620px minimum and scrolls sideways. Distractor pieces that belong nowhere are allowed and stay in the tray. Reference: Inside a Computer.

After everything is right, a Drag & place simulation can unlock a short run-through on the same stage (Inside a Computer runs one instruction through the labelled parts), so placing leads to seeing the idea work.

- **Where things go.** Pieces start in a tray in the left column (`lab-tray` of `lab-piece`). Targets live on the stage (`lab-bins` of `lab-bin`, or targets placed over a diagram). Placed pieces sit inside their target as `lab-placed` chips and can be picked up again.
- **Three ways to place, always all three.** Drag with mouse or finger; tap a piece, then tap a target; keyboard — Tab to a piece, Enter to pick it up, number keys 1–n to place it (number each target with `lab-bin__key`).
- **States.** Held: the piece gets a `yellow-200` fill and a purple ring, a ghost (`lab-ghost`) follows the pointer, and every target shows a dashed yellow outline. Hovered target: solid yellow outline. Placed: the piece snaps into the target.
- **Taking it back.** Drag a placed piece to another target or back onto the tray (the tray outlines while you hover it). Undo (Ctrl+Z and an icon button in the dock) steps back through every move; Reset clears the board.
- **Esc.** While a piece is held, Esc puts it down. Otherwise Esc opens the Learning index as usual.
- **Feedback.** Nothing is marked right or wrong until Check — the same rule as Predict. Check marks every placed piece with ✓ or ×; wrong pieces stay movable and the button becomes "Check again". The explanation line explains the first wrong piece. A practice simulation may give instant feedback instead, but say so in its Instructions chapter.
- **Below the stage.** An answers panel (each piece, the student's target, the right one after Check) and, where it helps, a payoff panel showing what the categories mean.
- **Colour.** Give each bin its own group colour (`lab-group-1` … `-8`) so pieces visibly belong to it, or colour pieces by their group once they're placed correctly when the colour would hint at the answer. See GroupColours.
- **Phones.** The tray moves into the dock as a horizontally scrolling strip, so pieces stay next to the targets while the student scrolls; tap-then-tap is the main way to place.

## Build

For constructing something and testing it: logic circuits, ER diagrams, automata. The left column gets two tabs, Parts and Selected, so a selected item's properties stay on the left too. "Check …" replaces Play. The stage is the board; results appear below as a table of expected against actual.

## Code

For simulations where students write code. The left column widens to `code-width` and holds Task, the editor and a dock with Run and Reset code. The stage replays what the code did, with a scrubber under it. Tests and console output sit below. The explanation line names the first failing test in plain words and may point to a line; the editor marks it with the error style. Never show the solution.

## Predict

For multiple choice. The left column holds the question and three or four answer cards, with Lock in answer at the bottom. Nothing plays until the student locks in — Predict never autoplays. Then the stage runs it, the chosen card turns right or wrong, the correct card is revealed, and the explanation line says why. "Replay with another answer" lets them watch the others. A panel below tracks their answers across the set. Picking an answer may already act on the stage — in the Bending Stress Challenge, tapping a load bends the beam — but the result (stress colours, right or wrong) stays hidden until Lock in. Reference: Bending Stress Challenge.

## Scrub

For fixed sequences with nothing to set: a protocol handshake, an instruction cycle. No left column; the right column takes the full width. A timeline scrubber with named steps sits under the stage; it plays through the steps as soon as the page opens, and Pause stops it. If the simulation gains even one variable, it becomes Step-through.

# Panels

Panels sit side by side in one row (`PanelArea`). There's one panel per
breadcrumb. You see the last two on desktop, and only the last one on
phones (below Tailwind's `md`, 768px). Each nested layout under
`app/(app)/projects` (and `tasks`, `team`) adds one `Panel`.

## Files

| File                   | What it does                                                                                                            |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Panel.js`             | One panel: title (with buttons on the right), header, scrolling body. Tags itself to slide out on back/jump navigations |
| `PanelArea.js`         | The row. Tells the CSS how many panels there are and if the last navigation went deeper                                 |
| `PanelBack.js`         | The back arrow before the last panel's title (up one level)                                                             |
| `ResourceFormPanel.js` | The panel every create/edit form sits in                                                                                |
| `usePanelNavigate.js`  | Going to a panel from code (after a save), with the right slide                                                         |
| `ScrollCatcher.js`     | Phones: an invisible layer over a details list that turns the first scroll into collapsing the card. Taps pass through  |
| `panelMoves.js`        | Compares two URLs: `deeper`, `back`, `jump` or `swap`                                                                   |
| `panels.css`           | Layout (part 1) and all the motion (part 2)                                                                             |

Outside this folder, only `Breadcrumb.js` and `ResourceForm.js` (Cancel)
know about animation: they pass `panelTransitionTypes(...)` to a Link.

## Phones vs desktop

The only difference is how many panels fit: `--visible-panels`, set on
`<html>` in `app/layout.js` with Tailwind (`[--visible-panels:1]
md:[--visible-panels:2]`). `PanelArea.js` sets `--panel-count` from the
URL. `panels.css` works out panel width, how far the row shifts and how far
jumps slide from those two numbers, the same way on every screen.

Hiding the panels pushed off the left (so Tab skips them) needs a different
selector per screen size, so that one is Tailwind classes in `PanelArea.js`
(`max-md:` and `md:`, written so they never overlap).

The Back button next to the breadcrumbs goes up one level (the previous
crumb), so it always closes the last panel with the same animation.

## How each move animates

| Move                      | How                                                                                                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deeper (click a row)      | CSS only. The row shifts left, new panel starts off to the right (`@starting-style`). On desktop the second panel needs no offset, it appears as the first shrinks to half. |
| Swap (task 1 -> task 2)   | Snaps. `data-panel-move="swap"` means no starting offset.                                                                                                                   |
| Back one level            | View transition. A picture of the leaving panel slides right; the rest is live CSS.                                                                                         |
| Jump back (earlier crumb) | View transition. Leaving panels slide right, the panels you land on follow from the left.                                                                                   |
| Browser back/forward      | No view transition (React skips them for back/forward). Panels that stay still slide; leaving panels just vanish.                                                           |

Panels that stay on the page always move with plain CSS transitions. View
transitions are only used for panels that are being removed, because by the
time they could animate they're already gone from the page.

## Turning it off

Delete part 2 of `panels.css`. Everything still works, it just snaps.

# Panels

Panels sit side by side in one row (`PanelArea`). There's one panel per
breadcrumb, and you see the last two. Each nested layout under
`app/projects` adds one `Panel`.

## Files

| File                         | What it does                                                         |
| ---------------------------- | -------------------------------------------------------------------- |
| `Panel.js`                   | One panel. Tags itself to slide out on back/jump navigations.        |
| `PanelArea.js`               | The row. Tells the CSS if the last navigation went deeper.           |
| `panelMoves.js`              | Compares two URLs: `deeper`, `back`, `jump` or `swap`.               |
| `panels.css`                 | Layout (part 1) and all the motion (part 2).                         |

Nothing outside this folder knows about animation, except two places that
pass `panelTransitionTypes(...)` to a Link: `Breadcrumb.js` and
`ResourceForm.js` (Cancel/Save).

## How each move animates

| Move                          | How                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------- |
| Deeper (click a row)          | CSS only. The row shifts left, new panel starts off to the right (`@starting-style`). |
| Swap (task 1 -> task 2)       | Snaps. `data-panel-move="swap"` means no starting offset.                             |
| Back one level                | View transition. A picture of the leaving panel slides right; the rest is live CSS.  |
| Jump back (earlier crumb)     | View transition. Leaving panels slide right, the panels you land on follow from the left. |
| Browser back/forward          | No view transition (React skips them for back/forward). Panels that stay still slide; leaving panels just vanish. |

Panels that stay on the page always move with plain CSS transitions. View
transitions are only used for panels that are being removed, because by the
time they could animate they're already gone from the page.

## Turning it off

Delete part 2 of `panels.css`. Everything still works, it just snaps.

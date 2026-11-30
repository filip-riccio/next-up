# Components

How the pieces fit together. Every resource (projects, tasks, milestones,
checklist items, comments) is built the same way, from the same shared
parts, so once you know one you know them all.

## Folders

| Folder                                                               | What's in it                                                        |
| -------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `projects/`, `tasks/`, `milestones/`, `checklistItems/`, `comments/` | One folder per resource: its panels, form, list and row             |
| `team/`                                                              | The team list and a member's tasks (users are read-only in the API) |
| `dashboard/`                                                         | The dashboard page and its stat cards and progress bars             |
| `auth/`                                                              | The login form and `RequireLogin`, which guards every app page      |
| `navigation/`                                                        | Sidebar (with the user card and phone menu) and breadcrumbs         |
| `panels/`                                                            | The sliding panel row. See `panels/README.md`                       |
| `ui/`                                                                | Shared building blocks with no resource of their own                |

## Inside a resource folder

Named resource first, so they sort together: `Task…`.

| File                  | What it is                                                           |
| --------------------- | -------------------------------------------------------------------- |
| `TaskDetailsPanel`    | One task: its card, then tabs (with a + to add) for its children     |
| `TaskCreatePanel`     | `/…/tasks/new`. Saves, then shows the new task pending and goes back |
| `TaskEditPanel`       | `/…/tasks/[id]/edit`. Saves or deletes, then goes back               |
| `TaskForm`            | The fields and their rules. Shared by create and edit                |
| `TaskList`, `TaskRow` | A list of tasks, and one task in it                                  |

Not every resource has every file. Milestones, checklist items and
comments have no details panel: they're edited straight from their row
(the whole row, or its Edit link for checklist items).

## Shared parts (`ui/`)

| Part                | Used for                                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `ResourceList`      | A list of rows, or its `empty` message ("No tasks yet.")                                                            |
| `ResourceRow`       | One row: main text, a grey `detail` line, a right-hand `aside`. Shows a spinner and isn't clickable while `pending` |
| `DetailsCard`       | The card at the top of a details panel. Phones: shrinks to its title on the first scroll, chevron opens it          |
| `Collapse`          | Shows or hides its children with a short shrink animation                                                           |
| `Tabs`              | Evenly split tabs with counts, and a + on the active one                                                            |
| `ResourceForm`      | A form's shell: error message, Cancel and Save                                                                      |
| `FormField`         | A label, its input and its error                                                                                    |
| `DeleteWithConfirm` | The red delete button at the bottom of an edit panel, and its dialog                                                |
| `ConfirmDialog`     | "Are you sure?", on the browser's own `<dialog>`                                                                    |
| `LeaveGuard`        | "Discard changes?" when leaving a changed form. `ResourceForm` renders it                                           |
| `PanelMessage`      | A line instead of content. `loadingStatus()` picks Loading / not found / error                                      |
| `Button`            | Plain, `primary` (blue) or `danger` (red). With `href` it's a link                                                  |
| `Spinner`           | The small spinning circle                                                                                           |
| `StatCard`          | One number in a small card (dashboard, project details). Optional note and progress bar                             |
| `ProgressBar`       | The thin green bar (milestone progress, tasks done)                                                                 |
| `ListToolbar`       | Sort buttons and search for a panel header. Tap the active sort to flip it                                          |

## Data (`lib/`)

| File                    | What it does                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `api/`                  | `ApiClient` sends requests; `ResourceApi` adds list/get/create/update/remove. One object per resource: `projects.get(id)` |
| `useApiData`            | Loads data for a panel. Shows a cached copy at once (if any) and refreshes it in the background; reloads after a save     |
| `apiCache`              | The in-memory cache behind `useApiData`, by key (e.g. `project-full-1`). Cleared on login and logout                      |
| `preload`               | After login, loads projects, tasks and the team (four requests) into the cache, so pages open at once                     |
| `useFormSubmit`         | A form's submit: checks, "Saving…", 422s under each field                                                                 |
| `useChanged`            | Whether a form's fields differ from how it opened                                                                         |
| `useListControls`       | Sorting (either direction, missing values last) and searching a list, for `ListToolbar`                                   |
| `dates`                 | `todayString()` and `isOverdue(task)`, shared by the dashboard and project cards                                          |
| `useIsPhone`            | True on phone-sized screens (below md), for behaviour that only phones get                                                |
| `taskHref`              | `useTaskHref(taskId)`: "this task" from the URL, so task panels work under projects, All Tasks or a team member           |
| `afterSave`             | After a save is accepted (202): show it pending, wait for the queue worker, reload, clear                                 |
| `pending`               | The saves still waiting, mixed into lists by `applyPending`                                                               |
| `session`, `useSession` | The login in sessionStorage, and who's logged in                                                                          |
| `withoutOrphans`        | Skips tasks and milestones whose project was deleted                                                                      |
| `formatDate`            | "2026-12-07" → "7 Dec"                                                                                                    |

## A save, start to finish

1. The form checks its fields (`useFormSubmit`). Problems show under the fields.
2. The panel sends the request. A 422 comes straight back and shows under
   the fields; the form stays open.
3. On a 202, `afterSave` adds the change to `pending` and the panel goes
   back (`usePanelNavigate`). Lists show it at once, dimmed with a spinner.
4. About 0.75s later every panel on screen reloads, and the pending change
   is cleared as the real record takes its place.

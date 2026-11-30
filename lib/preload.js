import { projects, tasks, users } from "./api";
import { readCache, writeCache } from "./apiCache";
import { getToken } from "./session";
import withoutOrphans from "./withoutOrphans";

// Loads the whole workspace in the background once you're logged in, so
// every page opens straight away, even the first time. Four requests, all
// at once (about half a second each on our API):
//   every project with its tasks, milestones and comments
//   every task with its checklist and comments
//   everyone on the team
//   the first page of All Tasks, exactly as that list loads it (so its
//   "Load more" carries on from the right place)
// Each one goes in the cache under the same key its panel uses, so the
// panel finds it there (and still fetches a fresh copy in the background).
//
// Fine for a small team (5 people, a few dozen tasks: about 60 KB). With
// thousands of tasks you'd preload less, e.g. only your own.
//
// Once per login: a new login (different token) preloads again.
let preloadedFor = null;

export async function preloadWorkspace() {
  const token = getToken();
  if (!token || preloadedFor === token) return;
  preloadedFor = token;

  try {
    const [projectPage, taskPage, userPage, firstTaskPage] = await Promise.all([
      projects.list({
        perPage: 100,
        include: ["tasks", "milestones", "comments"],
      }),
      tasks.list({ perPage: 100, include: ["checklist_items", "comments"] }),
      users.list({ perPage: 100 }),
      tasks.list(),
    ]);

    // The edit panels' keys too: their forms only need some of the fields.
    for (const project of projectPage.data) {
      fill(`project-full-${project.id}`, project);
      fill(`project-${project.id}`, project);
    }
    for (const task of taskPage.data) {
      fill(`task-full-${task.id}`, task);
      fill(`task-${task.id}`, task);
    }
    fill("projects", projectPage);
    fill("tasks", firstTaskPage);
    // The task forms' "Assigned to" list, and the Team pages (the same
    // shape components/team/loadTeam.js makes).
    fill("users", userPage);
    fill("team", {
      members: userPage.data,
      tasks: withoutOrphans(taskPage.data),
    });
  } catch {
    // Not worth an error message: panels load their own data anyway.
    // Let the next page view try again.
    preloadedFor = null;
  }
}

// Never replaces something a panel has already loaded (it may be newer).
function fill(key, data) {
  if (readCache(key) === undefined) writeCache(key, data);
}

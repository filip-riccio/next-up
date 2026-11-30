"use client";

import { usePathname } from "next/navigation";

// A task can be opened from three places, and stays under the one you
// came from:
//   /projects/[projectId]/tasks/[taskId]   from a project
//   /tasks/[taskId]                        from All Tasks
//   /team/[userId]/tasks/[taskId]          from a team member
// So the task's panels don't build their links themselves. They take
// "this task" from the current URL: everything up to /tasks/[taskId].
//
//   const taskHref = useTaskHref(taskId); // e.g. "/tasks/01h…"
//   `${taskHref}/edit`
export function useTaskHref(taskId) {
  const pathname = usePathname();
  if (!taskId) return null;
  const marker = `/tasks/${taskId}`;
  return pathname.slice(0, pathname.indexOf(marker) + marker.length);
}

// Where the task was opened from, e.g. after deleting it:
// "/projects/1/tasks/5" -> "/projects/1", "/tasks/5" -> "/tasks",
// "/team/2/tasks/5" -> "/team/2".
export function taskParentHref(taskHref) {
  return taskHref.replace(/\/tasks\/[^/]+$/, "") || "/tasks";
}

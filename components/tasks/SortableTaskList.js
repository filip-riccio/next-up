"use client";

import ListToolbar from "@/components/ui/ListToolbar";
import useListControls from "@/lib/useListControls";
import { byText } from "@/lib/compare";
import TaskList from "./TaskList";

const statusOrder = { todo: 0, in_progress: 1, done: 2 };

// Due dates are "2026-11-30" strings, so A to Z is also earliest first.
// No date or nobody assigned goes last.
const sorts = [
  { id: "due", label: "Due", compare: byText((task) => task.due_date) },
  { id: "name", label: "Name", compare: byText((task) => task.name) },
  {
    id: "status",
    label: "Status",
    compare: (a, b) => statusOrder[a.status] - statusOrder[b.status],
  },
  {
    id: "who",
    label: "Who",
    compare: byText((task) => task.assigned_to?.name),
  },
];

// A task list with the sort and search bar above it. Takes the same props
// as TaskList. Search looks in the task's name, who it's assigned to and
// (on the all-tasks page) its project.
export default function SortableTaskList({ tasks, ...listProps }) {
  const { shown, searching, toolbar } = useListControls(tasks, {
    sorts,
    searchText: (task) =>
      [task.name, task.assigned_to?.name, task.project?.name].join(" "),
  });

  return (
    <>
      <ListToolbar {...toolbar} searchLabel="Search tasks" />
      <TaskList
        tasks={shown}
        {...listProps}
        empty={searching ? "No tasks match." : listProps.empty}
      />
    </>
  );
}

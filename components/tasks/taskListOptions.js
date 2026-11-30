// How task lists sort and search (for useListControls), shared by a
// project's Tasks tab and All Tasks.
//
//   const { shown, searching, toolbar } = useListControls(tasks, taskListOptions);

const statusOrder = { todo: 0, in_progress: 1, done: 2 };

const taskListOptions = {
  // Due dates are "2026-11-30" strings, so A to Z is also soonest first.
  // No date or nobody assigned always goes last.
  sorts: [
    { id: "due", label: "Due", value: (task) => task.due_date },
    { id: "name", label: "Name", value: (task) => task.name },
    {
      id: "status",
      label: "Status",
      value: (task) => statusOrder[task.status],
    },
    { id: "who", label: "Who", value: (task) => task.assigned_to?.name },
  ],
  // The task's name, who it's assigned to and (on All Tasks) its project.
  searchText: (task) =>
    [task.name, task.assigned_to?.name, task.project?.name].join(" "),
};

export default taskListOptions;

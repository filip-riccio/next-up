"use client";

import { useState } from "react";
import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import Tabs from "@/components/ui/Tabs";
import ChecklistItemList from "@/components/checklistItems/ChecklistItemList";
import CommentList from "@/components/comments/CommentList";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending, applyPendingTo } from "@/lib/pending";
import { tasks, describeError } from "@/lib/api";
import TaskDetails from "./TaskDetails";

// The task panel: its details, then tabs for its checklist and comments.
// One request gets the task with both.
export default function TaskDetailsPanel({ projectId, taskId }) {
  const { data, error, loading } = useApiData(taskId, () =>
    tasks.get(taskId, { include: ["checklist_items", "comments"] }),
  );
  const pending = usePending("tasks");
  const pendingItems = usePending("checklist-items");
  const pendingComments = usePending("comments");
  // Stays chosen while a checklist item is open (the layout keeps this
  // panel mounted).
  const [tab, setTab] = useState("checklist");

  if (loading) {
    return (
      <Panel title="Task Details">
        <PanelMessage>Loading task…</PanelMessage>
      </Panel>
    );
  }

  // Also not found if the task belongs to a different project, so
  // /projects/A/tasks/<a task from B> doesn't show B's task under A.
  if (error || data.project.id !== projectId) {
    const notFound = !error || error.status === 404;
    return (
      <Panel title="Task Details">
        <PanelMessage error>
          {notFound ? "Task not found." : describeError(error)}
        </PanelMessage>
      </Panel>
    );
  }

  // An edit still waiting on the queue worker shows on the card straight away.
  const task = applyPendingTo(data, pending);

  // Checklist saves still waiting on the queue worker (ticks, new items for
  // this task, edits, deletes) show straight away, and count in the tab.
  const items = applyPending(
    task.checklist_items,
    pendingItems.filter(
      (change) => change.action !== "create" || change.fields.task_id === taskId,
    ),
  );

  const taskComments = applyPending(
    task.comments,
    pendingComments.filter(
      (change) =>
        change.action !== "create" ||
        (change.fields.commentable_type === "task" &&
          change.fields.commentable_id === taskId),
    ),
  );

  const tabs = [
    {
      id: "checklist",
      label: "Checklist",
      count: items.length,
      addHref: `/projects/${projectId}/tasks/${taskId}/checklist-items/new`,
      addLabel: "New checklist item",
    },
    {
      id: "comments",
      label: "Comments",
      count: taskComments.length,
      addHref: `/projects/${projectId}/tasks/${taskId}/comments/new`,
      addLabel: "New comment",
    },
  ];

  let content;
  if (tab === "checklist") {
    content =
      items.length === 0 ? (
        <PanelMessage>No checklist items yet.</PanelMessage>
      ) : (
        <ChecklistItemList
          checklistItems={items}
          baseHref={`/projects/${projectId}/tasks/${taskId}`}
        />
      );
  } else {
    content =
      taskComments.length === 0 ? (
        <PanelMessage>No comments yet.</PanelMessage>
      ) : (
        <CommentList
          comments={taskComments}
          baseHref={`/projects/${projectId}/tasks/${taskId}`}
        />
      );
  }

  return (
    <Panel
      title="Task Details"
      actions={
        <Button href={`/projects/${projectId}/tasks/${taskId}/edit`}>
          Edit
        </Button>
      }
      // In the header so the tabs stay put while the list scrolls.
      header={
        <>
          <TaskDetails task={task} />
          <Tabs tabs={tabs} active={tab} onChange={setTab} />
        </>
      }
    >
      <div role="tabpanel">{content}</div>
    </Panel>
  );
}

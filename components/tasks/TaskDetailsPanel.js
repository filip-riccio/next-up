"use client";

import { useState } from "react";
import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import Tabs from "@/components/ui/Tabs";
import ChecklistItemList from "@/components/checklistItems/ChecklistItemList";
import CommentList from "@/components/comments/CommentList";
import useApiData from "@/lib/useApiData";
import { usePending, applyPendingTo } from "@/lib/pending";
import { tasks, describeError } from "@/lib/api";
import TaskDetails from "./TaskDetails";

// The task panel: its details, then tabs for its checklist and comments.
// One request gets the task with both.
export default function TaskDetailsPanel({ projectId, taskId }) {
  const { data, error, loading } = useApiData(taskId, () =>
    tasks.get(taskId, { include: ["checklist_items", "comments"] }),
  );
  const pending = usePending("tasks");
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

  const tabs = [
    { id: "checklist", label: "Checklist", count: task.checklist_items.length },
    { id: "comments", label: "Comments", count: task.comments.length },
  ];

  let content;
  if (tab === "checklist") {
    content =
      task.checklist_items.length === 0 ? (
        <PanelMessage>No checklist items yet.</PanelMessage>
      ) : (
        <ChecklistItemList
          checklistItems={task.checklist_items}
          baseHref={`/projects/${projectId}/tasks/${taskId}`}
        />
      );
  } else {
    content =
      task.comments.length === 0 ? (
        <PanelMessage>No comments yet.</PanelMessage>
      ) : (
        <CommentList comments={task.comments} />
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

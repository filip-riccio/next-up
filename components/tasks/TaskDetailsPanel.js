"use client";

import { useState } from "react";
import Panel from "@/components/panels/Panel";
import ScrollCatcher from "@/components/panels/ScrollCatcher";
import useIsPhone from "@/lib/useIsPhone";
import { loadingStatus } from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import Tabs from "@/components/ui/Tabs";
import ChecklistItemList from "@/components/checklistItems/ChecklistItemList";
import CommentList from "@/components/comments/CommentList";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending, applyPendingTo } from "@/lib/pending";
import { tasks } from "@/lib/api";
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
  // The layout keeps this panel mounted while you're deeper in, so the
  // chosen tab (and the card's size) are the same when you come back.
  const [tab, setTab] = useState("checklist");
  // On phones the card shrinks to its title on the first scroll, to give
  // the list more room (a ScrollCatcher takes that scroll, so the list
  // doesn't move). Only its chevron opens it again. Desktop has the room,
  // so the card stays open there.
  const isPhone = useIsPhone();
  const [collapsedOnPhone, setCollapsed] = useState(false);
  const collapsed = isPhone && collapsedOnPhone;

  // Also not found if the task belongs to a different project, so
  // /projects/A/tasks/<a task from B> doesn't show B's task under A.
  const status = loadingStatus({
    loading,
    error,
    what: "task",
    missing: data?.project.id !== projectId,
  });
  if (status) return <Panel title="Task Details">{status}</Panel>;

  // An edit still waiting on the queue worker shows on the card straight away.
  const task = applyPendingTo(data, pending);

  // Saves still waiting on the queue worker (ticks, new items, edits,
  // deletes) show straight away, and count in the tabs. New ones only count
  // here if they're for this task.
  const items = applyPending(
    task.checklist_items,
    pendingItems,
    (item) => item.task_id === taskId,
  );
  const taskComments = applyPending(
    task.comments,
    pendingComments,
    (comment) =>
      comment.commentable_type === "task" && comment.commentable_id === taskId,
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
    content = (
      <ChecklistItemList
        checklistItems={items}
        baseHref={`/projects/${projectId}/tasks/${taskId}`}
      />
    );
  } else {
    content = (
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
      overlay={
        <ScrollCatcher
          active={isPhone && !collapsed}
          onCatch={() => setCollapsed(true)}
        />
      }
      header={
        <>
          <TaskDetails
            task={task}
            collapsed={collapsed}
            onExpand={() => setCollapsed(false)}
          />
          <Tabs tabs={tabs} active={tab} onChange={setTab} />
        </>
      }
    >
      <div role="tabpanel">{content}</div>
    </Panel>
  );
}

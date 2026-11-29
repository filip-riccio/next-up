"use client";

import { useState } from "react";
import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import Tabs from "@/components/ui/Tabs";
import TaskList from "@/components/tasks/TaskList";
import MilestoneList from "@/components/milestones/MilestoneList";
import CommentList from "@/components/comments/CommentList";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending, applyPendingTo } from "@/lib/pending";
import { projects, describeError } from "@/lib/api";
import ProjectDetails from "./ProjectDetails";

// The project panel: its details, then tabs for its tasks, milestones and
// comments. One request gets all of it
// (?include=tasks,milestones,comments).
export default function ProjectDetailsPanel({ projectId }) {
  const { data, error, loading } = useApiData(projectId, () =>
    projects.get(projectId, { include: ["tasks", "milestones", "comments"] }),
  );
  const pending = usePending("projects");
  const pendingTasks = usePending("tasks");
  const pendingMilestones = usePending("milestones");
  const pendingComments = usePending("comments");
  // The layout keeps this panel mounted while you're in one of its tasks,
  // so the chosen tab is still chosen when you come back.
  const [tab, setTab] = useState("tasks");

  if (loading) {
    return (
      <Panel title="Project Details">
        <PanelMessage>Loading project…</PanelMessage>
      </Panel>
    );
  }

  if (error) {
    // notFound() only works in Server Components, and this has to load in
    // the browser, so an unknown id gets a message in the panel instead.
    return (
      <Panel title="Project Details">
        <PanelMessage error>
          {error.status === 404 ? "Project not found." : describeError(error)}
        </PanelMessage>
      </Panel>
    );
  }

  // An edit still waiting on the queue worker shows on the card straight away.
  const project = applyPendingTo(data, pending);
  // Task saves still waiting on the queue worker. New tasks only count here
  // if they're for this project.
  const projectTasks = applyPending(
    project.tasks,
    pendingTasks.filter(
      (change) =>
        change.action !== "create" || change.fields.project_id === projectId,
    ),
  );

  const projectMilestones = applyPending(
    project.milestones,
    pendingMilestones.filter(
      (change) =>
        change.action !== "create" || change.fields.project_id === projectId,
    ),
  );

  const projectComments = applyPending(
    project.comments,
    pendingComments.filter(
      (change) =>
        change.action !== "create" ||
        (change.fields.commentable_type === "project" &&
          change.fields.commentable_id === projectId),
    ),
  );

  const tabs = [
    {
      id: "tasks",
      label: "Tasks",
      count: projectTasks.length,
      addHref: `/projects/${projectId}/tasks/new`,
      addLabel: "New task",
    },
    {
      id: "milestones",
      label: "Milestones",
      count: projectMilestones.length,
      addHref: `/projects/${projectId}/milestones/new`,
      addLabel: "New milestone",
    },
    {
      id: "comments",
      label: "Comments",
      count: projectComments.length,
      addHref: `/projects/${projectId}/comments/new`,
      addLabel: "New comment",
    },
  ];

  let content;
  if (tab === "tasks") {
    content =
      projectTasks.length === 0 ? (
        <PanelMessage>No tasks yet.</PanelMessage>
      ) : (
        <TaskList tasks={projectTasks} projectId={projectId} />
      );
  } else if (tab === "milestones") {
    content =
      projectMilestones.length === 0 ? (
        <PanelMessage>No milestones yet.</PanelMessage>
      ) : (
        <MilestoneList milestones={projectMilestones} projectId={projectId} />
      );
  } else {
    content =
      projectComments.length === 0 ? (
        <PanelMessage>No comments yet.</PanelMessage>
      ) : (
        <CommentList
          comments={projectComments}
          baseHref={`/projects/${projectId}`}
        />
      );
  }

  return (
    <Panel
      title="Project Details"
      actions={<Button href={`/projects/${projectId}/edit`}>Edit</Button>}
      // In the header (outside the scrolling area) so the tabs stay put
      // while a long list scrolls under them.
      header={
        <>
          <ProjectDetails project={project} />
          <Tabs tabs={tabs} active={tab} onChange={setTab} />
        </>
      }
    >
      <div role="tabpanel">{content}</div>
    </Panel>
  );
}

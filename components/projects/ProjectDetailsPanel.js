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
import { usePending, applyPendingTo } from "@/lib/pending";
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

  const tabs = [
    { id: "tasks", label: "Tasks", count: project.tasks.length },
    { id: "milestones", label: "Milestones", count: project.milestones.length },
    { id: "comments", label: "Comments", count: project.comments.length },
  ];

  let content;
  if (tab === "tasks") {
    content =
      project.tasks.length === 0 ? (
        <PanelMessage>No tasks yet.</PanelMessage>
      ) : (
        <TaskList tasks={project.tasks} projectId={projectId} />
      );
  } else if (tab === "milestones") {
    content =
      project.milestones.length === 0 ? (
        <PanelMessage>No milestones yet.</PanelMessage>
      ) : (
        <MilestoneList milestones={project.milestones} />
      );
  } else {
    content =
      project.comments.length === 0 ? (
        <PanelMessage>No comments yet.</PanelMessage>
      ) : (
        <CommentList comments={project.comments} />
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

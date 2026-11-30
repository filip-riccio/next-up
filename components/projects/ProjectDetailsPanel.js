"use client";

import { useState } from "react";
import Panel from "@/components/panels/Panel";
import { loadingStatus } from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import Tabs from "@/components/ui/Tabs";
import DetailsCard from "@/components/ui/DetailsCard";
import ProjectStats from "./ProjectStats";
import SortableTaskList from "@/components/tasks/SortableTaskList";
import MilestoneList from "@/components/milestones/MilestoneList";
import CommentList from "@/components/comments/CommentList";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending, applyPendingTo } from "@/lib/pending";
import { projects } from "@/lib/api";

// The project panel: its details, a few numbers about it, then tabs for its tasks, milestones and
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
  // No tab open at first, so the whole card shows. Opening one shrinks the
  // card to its title. The layout keeps this panel mounted while you're in
  // one of its tasks, so the chosen tab is still open when you come back.
  const [tab, setTab] = useState(null);

  const status = loadingStatus({ loading, error, what: "project" });
  if (status) return <Panel title="Project Details">{status}</Panel>;

  // An edit still waiting on the queue worker shows on the card straight away.
  const project = applyPendingTo(data, pending);
  // Saves still waiting on the queue worker show straight away, and count
  // in the tabs. New ones only count here if they're for this project.
  const projectTasks = applyPending(
    project.tasks,
    pendingTasks,
    (task) => task.project_id === projectId,
  );
  const projectMilestones = applyPending(
    project.milestones,
    pendingMilestones,
    (milestone) => milestone.project_id === projectId,
  );
  const projectComments = applyPending(
    project.comments,
    pendingComments,
    (comment) =>
      comment.commentable_type === "project" &&
      comment.commentable_id === projectId,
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
    content = <SortableTaskList tasks={projectTasks} projectId={projectId} />;
  } else if (tab === "milestones") {
    content = (
      <MilestoneList milestones={projectMilestones} projectId={projectId} />
    );
  } else if (tab === "comments") {
    content = (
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
          <DetailsCard
            title={project.name}
            description={project.description}
            pending={project.pending}
            collapsed={tab !== null}
            onExpand={() => setTab(null)}
            below={
              <ProjectStats
                tasks={projectTasks}
                milestones={projectMilestones}
              />
            }
          />
          <Tabs tabs={tabs} active={tab} onChange={setTab} />
        </>
      }
    >
      {content && <div role="tabpanel">{content}</div>}
    </Panel>
  );
}

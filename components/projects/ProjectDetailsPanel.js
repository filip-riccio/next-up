"use client";

import { useState } from "react";
import Panel from "@/components/panels/Panel";
import ScrollCatcher from "@/components/panels/ScrollCatcher";
import useIsPhone from "@/lib/useIsPhone";
import { loadingStatus } from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import Tabs from "@/components/ui/Tabs";
import DetailsCard from "@/components/ui/DetailsCard";
import Collapse from "@/components/ui/Collapse";
import ProjectStats from "./ProjectStats";
import TaskList from "@/components/tasks/TaskList";
import taskListOptions from "@/components/tasks/taskListOptions";
import ListToolbar from "@/components/ui/ListToolbar";
import useListControls from "@/lib/useListControls";
import MilestoneList from "@/components/milestones/MilestoneList";
import CommentList from "@/components/comments/CommentList";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending, applyPendingTo } from "@/lib/pending";
import { projects } from "@/lib/api";

// The project panel: its details, a few numbers about it, then tabs for its tasks, milestones and
// comments. One request gets all of it
// (?include=tasks,milestones,comments).
export default function ProjectDetailsPanel({ projectId }) {
  const { data, error, loading } = useApiData(`project-full-${projectId}`, () =>
    projects.get(projectId, { include: ["tasks", "milestones", "comments"] }),
  );
  const pending = usePending("projects");
  const pendingTasks = usePending("tasks");
  const pendingMilestones = usePending("milestones");
  const pendingComments = usePending("comments");
  // The layout keeps this panel mounted while you're deeper in, so the
  // chosen tab (and the card's size) are the same when you come back.
  const [tab, setTab] = useState("tasks");
  // On phones the card shrinks to its title on the first scroll, to give
  // the list more room (a ScrollCatcher takes that scroll, so the list
  // doesn't move). Only its chevron opens it again. Desktop has the room,
  // so the card stays open there.
  const isPhone = useIsPhone();
  const [collapsedOnPhone, setCollapsed] = useState(false);
  const collapsed = isPhone && collapsedOnPhone;

  // Saves still waiting on the queue worker show straight away, and count
  // in the tabs. New ones only count here if they're for this project.
  // The tasks are worked out before the loading check below (an empty list
  // until they load) because useListControls is a hook, and hooks can't
  // come after an early return.
  const projectTasks = data
    ? applyPending(
        data.tasks,
        pendingTasks,
        (task) => task.project_id === projectId,
      )
    : [];
  const taskControls = useListControls(projectTasks, taskListOptions);

  const status = loadingStatus({ loading, error, what: "project" });
  if (status) return <Panel title="Project Details">{status}</Panel>;

  // An edit still waiting on the queue worker shows on the card straight away.
  const project = applyPendingTo(data, pending);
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
    content = (
      <TaskList
        tasks={taskControls.shown}
        basePath={`/projects/${projectId}/tasks`}
        empty={taskControls.searching ? "No tasks match." : undefined}
      />
    );
  } else if (tab === "milestones") {
    content = (
      <MilestoneList milestones={projectMilestones} projectId={projectId} />
    );
  } else {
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
      // In the header (outside the scrolling area) so the tabs and the sort
      // and search bar stay put while a long list scrolls under them.
      overlay={
        <ScrollCatcher
          active={isPhone && !collapsed}
          onCatch={() => setCollapsed(true)}
        />
      }
      header={
        <>
          <DetailsCard
            title={project.name}
            description={project.description}
            pending={project.pending}
            collapsed={collapsed}
            onExpand={() => setCollapsed(false)}
            below={
              <ProjectStats
                tasks={projectTasks}
                milestones={projectMilestones}
              />
            }
          />
          <Tabs tabs={tabs} active={tab} onChange={setTab} />
          {/* On phones only once the card has collapsed: it slides down
              as the card shrinks. Always there on desktop. */}
          {tab === "tasks" && (
            <Collapse open={collapsed || !isPhone}>
              <ListToolbar
                {...taskControls.toolbar}
                searchLabel="Search tasks"
              />
            </Collapse>
          )}
        </>
      }
    >
      <div role="tabpanel">{content}</div>
    </Panel>
  );
}

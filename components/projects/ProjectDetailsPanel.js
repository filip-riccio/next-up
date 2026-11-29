"use client";

import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import TaskList from "@/components/tasks/TaskList";
import MilestoneList from "@/components/milestones/MilestoneList";
import useApiData from "@/lib/useApiData";
import { projects, describeError } from "@/lib/api";
import ProjectDetails from "./ProjectDetails";
import styles from "./ProjectDetailsPanel.module.css";

// The project panel: its details, then its tasks and milestones. One request gets the
// project with its tasks and milestones (?include=tasks,milestones).
export default function ProjectDetailsPanel({ projectId }) {
  const { data: project, error, loading } = useApiData(projectId, () =>
    projects.get(projectId, { include: ["tasks", "milestones"] }),
  );

  let header = null;
  let content;

  if (loading) {
    content = <PanelMessage>Loading project…</PanelMessage>;
  } else if (error) {
    // notFound() only works in Server Components, and this has to load in
    // the browser, so an unknown id gets a message in the panel instead.
    content = (
      <PanelMessage error>
        {error.status === 404 ? "Project not found." : describeError(error)}
      </PanelMessage>
    );
  } else {
    header = <ProjectDetails project={project} />;
    content = (
      <>
        <h3 className={styles.sectionTitle}>Tasks</h3>
        {project.tasks.length === 0 ? (
          <PanelMessage>No tasks yet.</PanelMessage>
        ) : (
          <TaskList tasks={project.tasks} projectId={projectId} />
        )}

        <h3 className={styles.sectionTitle}>Milestones</h3>
        {project.milestones.length === 0 ? (
          <PanelMessage>No milestones yet.</PanelMessage>
        ) : (
          <MilestoneList milestones={project.milestones} />
        )}
      </>
    );
  }

  return (
    <Panel title="Project Details" header={header}>
      {content}
    </Panel>
  );
}

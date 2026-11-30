"use client";

import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import usePanelNavigate from "@/components/panels/usePanelNavigate";
import { loadingStatus } from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import { projects } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import ProjectForm from "./ProjectForm";

// /projects/[id]/edit. Once the API accepts the change (202) the project's
// card and row show the new values straight away, with a spinner.
// Delete lives here too, at the bottom, behind a confirm dialog.
export default function ProjectEditPanel({ projectId }) {
  const goTo = usePanelNavigate();
  const projectHref = `/projects/${projectId}`;
  const {
    data: project,
    error,
    loading,
  } = useApiData(`project-${projectId}`, () => projects.get(projectId));

  async function handleSave(values) {
    await projects.update(projectId, values);
    afterSave({
      resource: "projects",
      action: "update",
      targetId: projectId,
      fields: values,
    });
    goTo(projectHref);
  }

  async function handleDelete() {
    await projects.remove(projectId);
    // The row stays in the list, dimmed, until the queue worker deletes it.
    afterSave({ resource: "projects", action: "delete", targetId: projectId });
    goTo("/projects");
  }

  const status = loadingStatus({
    loading,
    error,
    what: "project",
  });

  return (
    <ResourceFormPanel title="Edit Project">
      {status ?? (
        <>
          <ProjectForm
            initialValues={project}
            submitLabel="Save Changes"
            cancelHref={projectHref}
            onSave={handleSave}
          />
          <DeleteWithConfirm
            label="Delete project"
            title="Delete project?"
            message={`Delete "${project.name}"? This can't be undone.`}
            onDelete={handleDelete}
          />
        </>
      )}
    </ResourceFormPanel>
  );
}

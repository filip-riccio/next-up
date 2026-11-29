"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import PanelMessage from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import { projects, describeError } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import ProjectForm from "./ProjectForm";

// /projects/[id]/edit. Once the API accepts the change (202) the project's
// card and row show the new values straight away, with a spinner.
// Delete lives here too, at the bottom, behind a confirm dialog.
export default function ProjectEditPanel({ projectId }) {
  const router = useRouter();
  const pathname = usePathname();
  const projectHref = `/projects/${projectId}`;
  const { data: project, error, loading } = useApiData(projectId, () =>
    projects.get(projectId),
  );

  async function handleSave(values) {
    await projects.update(projectId, values);
    afterSave({
      resource: "projects",
      action: "update",
      targetId: projectId,
      fields: values,
    });
    router.push(projectHref, {
      transitionTypes: panelTransitionTypes(pathname, projectHref),
    });
  }

  async function handleDelete() {
    await projects.remove(projectId);
    // The row stays in the list, dimmed, until the queue worker deletes it.
    afterSave({ resource: "projects", action: "delete", targetId: projectId });
    router.push("/projects", {
      transitionTypes: panelTransitionTypes(pathname, "/projects"),
    });
  }

  let content;
  if (loading) {
    content = <PanelMessage>Loading project…</PanelMessage>;
  } else if (error) {
    content = (
      <PanelMessage error>
        {error.status === 404 ? "Project not found." : describeError(error)}
      </PanelMessage>
    );
  } else {
    content = (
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
    );
  }

  return <ResourceFormPanel title="Edit Project">{content}</ResourceFormPanel>;
}

"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import PanelMessage from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import useApiData from "@/lib/useApiData";
import { projects, describeError } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import ProjectForm from "./ProjectForm";
import styles from "./ProjectEditPanel.module.css";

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
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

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
    setDeleting(true);
    setDeleteError("");
    try {
      await projects.remove(projectId);
      // The row stays in the list, dimmed, until the queue worker deletes it.
      afterSave({ resource: "projects", action: "delete", targetId: projectId });
      router.push("/projects", {
        transitionTypes: panelTransitionTypes(pathname, "/projects"),
      });
    } catch (error) {
      setDeleting(false);
      setDeleteError(describeError(error));
    }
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

        <div className={styles.dangerZone}>
          <Button variant="danger" onClick={() => setConfirmOpen(true)}>
            Delete project
          </Button>
        </div>

        <ConfirmDialog
          open={confirmOpen}
          title="Delete project?"
          message={`Delete "${project.name}"? This can't be undone.`}
          confirmLabel="Delete"
          busyLabel="Deleting…"
          busy={deleting}
          error={deleteError}
          onConfirm={handleDelete}
          onCancel={() => setConfirmOpen(false)}
        />
      </>
    );
  }

  return <ResourceFormPanel title="Edit Project">{content}</ResourceFormPanel>;
}

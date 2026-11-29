"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import PanelMessage from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import { milestones, describeError } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import MilestoneForm from "./MilestoneForm";

// /projects/[id]/milestones/[milestoneId]/edit, opened straight from the
// milestone's row (milestones have no details panel). Saving and deleting
// both go back to the project, where the row shows pending until it's done.
export default function MilestoneEditPanel({ projectId, milestoneId }) {
  const router = useRouter();
  const pathname = usePathname();
  const projectHref = `/projects/${projectId}`;
  const { data: milestone, error, loading } = useApiData(milestoneId, () =>
    milestones.get(milestoneId),
  );

  function goBack() {
    router.push(projectHref, {
      transitionTypes: panelTransitionTypes(pathname, projectHref),
    });
  }

  async function handleSave(body) {
    await milestones.update(milestoneId, body);
    afterSave({
      resource: "milestones",
      action: "update",
      targetId: milestoneId,
      fields: {
        title: body.title,
        description: body.description,
        due_date: body.due_date,
        completed_at: body.completed_at,
      },
    });
    goBack();
  }

  async function handleDelete() {
    await milestones.remove(milestoneId);
    afterSave({ resource: "milestones", action: "delete", targetId: milestoneId });
    goBack();
  }

  let content;
  if (loading) {
    content = <PanelMessage>Loading milestone…</PanelMessage>;
  } else if (error || milestone.project?.id !== projectId) {
    // Also not found if it belongs to a different project.
    const notFound = !error || error.status === 404;
    content = (
      <PanelMessage error>
        {notFound ? "Milestone not found." : describeError(error)}
      </PanelMessage>
    );
  } else {
    content = (
      <>
        <MilestoneForm
          projectId={projectId}
          initialValues={milestone}
          submitLabel="Save Changes"
          cancelHref={projectHref}
          onSave={handleSave}
        />
        <DeleteWithConfirm
          label="Delete milestone"
          title="Delete milestone?"
          message={`Delete "${milestone.title}"? This can't be undone.`}
          onDelete={handleDelete}
        />
      </>
    );
  }

  return (
    <ResourceFormPanel title="Edit Milestone">{content}</ResourceFormPanel>
  );
}

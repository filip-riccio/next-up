"use client";

import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import usePanelNavigate from "@/components/panels/usePanelNavigate";
import { loadingStatus } from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import { milestones } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import MilestoneForm from "./MilestoneForm";

// /projects/[id]/milestones/[milestoneId]/edit, opened straight from the
// milestone's row (milestones have no details panel). Saving and deleting
// both go back to the project, where the row shows pending until it's done.
export default function MilestoneEditPanel({ projectId, milestoneId }) {
  const goTo = usePanelNavigate();
  const projectHref = `/projects/${projectId}`;
  const {
    data: milestone,
    error,
    loading,
  } = useApiData(`milestone-${milestoneId}`, () => milestones.get(milestoneId));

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
    goTo(projectHref);
  }

  async function handleDelete() {
    await milestones.remove(milestoneId);
    afterSave({
      resource: "milestones",
      action: "delete",
      targetId: milestoneId,
    });
    goTo(projectHref);
  }

  const status = loadingStatus({
    loading,
    error,
    what: "milestone",
    missing: milestone?.project?.id !== projectId,
  });

  return (
    <ResourceFormPanel title="Edit Milestone">
      {status ?? (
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
      )}
    </ResourceFormPanel>
  );
}

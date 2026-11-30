"use client";

import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import usePanelNavigate from "@/components/panels/usePanelNavigate";
import useApiData from "@/lib/useApiData";
import { projects, milestones } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import MilestoneForm from "./MilestoneForm";

// /projects/[id]/milestones/new. Once the API accepts it (202) it shows in
// the project's Milestones tab straight away as pending.
export default function MilestoneCreatePanel({ projectId }) {
  const goTo = usePanelNavigate();
  const projectHref = `/projects/${projectId}`;
  // Only for the project's name, so the dashboard's milestone progress can
  // count the pending milestone under the right project.
  const { data: project } = useApiData(`project-${projectId}`, () =>
    projects.get(projectId),
  );

  async function handleSave(body) {
    await milestones.create(body);
    afterSave({
      resource: "milestones",
      action: "create",
      fields: {
        ...body,
        project: { id: projectId, name: project?.name ?? "" },
      },
    });
    goTo(projectHref);
  }

  return (
    <ResourceFormPanel title="New Milestone">
      <MilestoneForm
        projectId={projectId}
        submitLabel="Create Milestone"
        cancelHref={projectHref}
        onSave={handleSave}
      />
    </ResourceFormPanel>
  );
}
